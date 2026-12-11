// What is playing and what comes next.
//
// `queue` is the full list of hymn ids in playing order and `index` points at the
// current one, so next / previous / jump are only a change of index.
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getSong, isPlayable } from '../data/catalog';
import * as audio from '../services/audioEngine';
import { shuffle as shuffled } from '../utils/random';
import { useLibraryStore } from './useLibraryStore';
import { useProgressStore } from './useProgressStore';

const RESTART_THRESHOLD = 3; // seconds: "previous" restarts the hymn after this
const SAVE_EVERY = 10; // seconds between saves of the resume position
export const SLEEP_AT_END = 'end';

// Id of the hymn in the audio engine. Differs from the current one after a restart
// of the app or after the mini player was closed: then "play" has to load it first.
let loadedId = null;

const setProgress = (position, duration) =>
  useProgressStore.setState(duration === undefined ? { position } : { position, duration });

export const usePlayerStore = create(
  persist(
    (set, get) => {
      const currentId = () => get().queue[get().index] ?? null;

      /** Loads and plays queue[index]. */
      const startAt = (index, position = 0) => {
        const song = getSong(get().queue[index]);
        if (!isPlayable(song)) return;
        set({ index, isPlaying: true, resumeAt: position, isOpen: true });
        setProgress(position, song.duration);
        loadedId = song.id;
        try {
          audio.load(song.audio, {
            title: song.title,
            artist: song.artist,
            album: song.categoryName,
            position,
          });
          useLibraryStore.getState().recordPlay(song.id);
        } catch (error) {
          console.error('Playback failed', error);
          loadedId = null;
          set({ isPlaying: false });
        }
      };

      const pauseHere = () => {
        audio.pause();
        set({ isPlaying: false, resumeAt: useProgressStore.getState().position });
      };

      const finishPlayback = () => {
        audio.pause();
        audio.seek(0);
        setProgress(0);
        set({ isPlaying: false, resumeAt: 0 });
      };

      const handleFinished = () => {
        const { repeat, queue, index, sleepAt } = get();
        if (sleepAt === SLEEP_AT_END) {
          set({ sleepAt: null });
          finishPlayback();
        } else if (repeat === 'one') {
          startAt(index);
        } else if (index < queue.length - 1) {
          startAt(index + 1);
        } else if (repeat === 'all') {
          startAt(0);
        } else {
          finishPlayback();
        }
      };

      audio.setStatusListener((status) => {
        if (loadedId === null) return;
        if (status.didJustFinish) {
          handleFinished();
          return;
        }
        // While a file is loading the engine briefly reports "not playing" at 0:00.
        if (!status.isLoaded) return;

        const { isPlaying, resumeAt, sleepAt } = get();
        const position = status.currentTime ?? 0;
        setProgress(position, status.duration > 0 ? status.duration : undefined);
        if (Boolean(status.playing) !== isPlaying) set({ isPlaying: Boolean(status.playing) });
        if (Math.abs(position - resumeAt) >= SAVE_EVERY) set({ resumeAt: position });
        if (typeof sleepAt === 'number' && Date.now() >= sleepAt) {
          set({ sleepAt: null });
          pauseHere();
        }
      });

      return {
        queue: [],
        originalQueue: [], // order before shuffling
        index: -1,
        isPlaying: false,
        isOpen: false, // whether the mini player is showing
        repeat: 'off', // 'off' | 'all' | 'one'
        shuffle: false,
        sleepAt: null, // timestamp in ms, SLEEP_AT_END or null
        resumeAt: 0,

        /** Plays `songs`, starting with `startId`; unplayable hymns are left out. */
        playSongs: (songs, startId) => {
          const ids = [...new Set(songs.filter(isPlayable).map((song) => song.id))];
          if (ids.length === 0) return;
          const first = ids.includes(startId) ? startId : ids[0];

          // Already on: keep going instead of starting over.
          const alreadyOn = first === loadedId && first === currentId();
          const queue = get().shuffle
            ? [first, ...shuffled(ids.filter((id) => id !== first))]
            : ids;
          set({ queue, originalQueue: ids, index: queue.indexOf(first) });
          if (alreadyOn) {
            audio.play();
            set({ isPlaying: true, isOpen: true });
          } else {
            startAt(queue.indexOf(first));
          }
        },

        shuffleSongs: (songs) => {
          const playable = songs.filter(isPlayable);
          if (playable.length === 0) return;
          set({ shuffle: true });
          get().playSongs(songs, playable[Math.floor(Math.random() * playable.length)].id);
        },

        togglePlay: () => {
          const { isPlaying, index, resumeAt } = get();
          const id = currentId();
          if (id === null) return;
          if (loadedId !== id) startAt(index, resumeAt);
          else if (isPlaying) pauseHere();
          else {
            audio.play();
            set({ isPlaying: true });
          }
        },

        next: () => {
          const { index, queue, repeat } = get();
          if (index < queue.length - 1) startAt(index + 1);
          else if (repeat === 'all' && queue.length > 0) startAt(0);
        },

        previous: () => {
          const { index } = get();
          const { position } = useProgressStore.getState();
          if (position > RESTART_THRESHOLD || index <= 0) get().seek(0);
          else startAt(index - 1);
        },

        jumpTo: (index) => {
          if (index === get().index) get().togglePlay();
          else startAt(index);
        },

        seek: (seconds) => {
          setProgress(seconds);
          set({ resumeAt: seconds });
          if (loadedId === currentId()) audio.seek(seconds);
        },

        /** Stops and hides the mini player; the queue stays for next time. */
        close: () => {
          audio.stop();
          loadedId = null;
          set({ isPlaying: false, isOpen: false, sleepAt: null });
        },

        // ── Queue ──────────────────────────────────────────────
        playNextInQueue: (songId) => {
          const id = currentId();
          if (id === null) {
            get().playSongs([getSong(songId)], songId);
            return;
          }
          if (songId === id) return;
          const insert = (list) => {
            const rest = list.filter((other) => other !== songId);
            rest.splice(rest.indexOf(id) + 1, 0, songId);
            return rest;
          };
          const queue = insert(get().queue);
          set({ queue, originalQueue: insert(get().originalQueue), index: queue.indexOf(id) });
        },

        addToQueue: (songId) => {
          const id = currentId();
          if (id === null) {
            get().playSongs([getSong(songId)], songId);
            return;
          }
          if (songId === id) return;
          const append = (list) => [...list.filter((other) => other !== songId), songId];
          const queue = append(get().queue);
          set({ queue, originalQueue: append(get().originalQueue), index: queue.indexOf(id) });
        },

        removeFromQueue: (songId) => {
          const id = currentId();
          if (songId === id) return;
          const queue = get().queue.filter((other) => other !== songId);
          set({
            queue,
            originalQueue: get().originalQueue.filter((other) => other !== songId),
            index: queue.indexOf(id),
          });
        },

        clearUpcoming: () => {
          const { queue, index } = get();
          const kept = queue.slice(0, index + 1);
          set({ queue: kept, originalQueue: kept });
        },

        // ── Modes ──────────────────────────────────────────────
        toggleShuffle: () => {
          const id = currentId();
          const { shuffle, originalQueue } = get();
          if (id === null) {
            set({ shuffle: !shuffle });
            return;
          }
          const queue = shuffle
            ? originalQueue
            : [id, ...shuffled(originalQueue.filter((other) => other !== id))];
          set({ shuffle: !shuffle, queue, index: queue.indexOf(id) });
        },

        cycleRepeat: () =>
          set(({ repeat }) => ({ repeat: { off: 'all', all: 'one', one: 'off' }[repeat] })),

        /** minutes, SLEEP_AT_END, or null to turn it off */
        setSleepTimer: (value) =>
          set({ sleepAt: typeof value === 'number' ? Date.now() + value * 60000 : value }),
      };
    },
    {
      name: 'player-v1',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ queue, originalQueue, index, repeat, shuffle, resumeAt, isOpen }) => ({
        queue, originalQueue, index, repeat, shuffle, resumeAt, isOpen,
      }),
      // Drop hymns that no longer exist in this version of the app.
      merge: (saved, initial) => {
        if (!saved) return initial;
        const exists = (id) => isPlayable(getSong(id));
        const queue = (saved.queue ?? []).filter(exists);
        const id = saved.queue?.[saved.index];
        const index = queue.indexOf(id);
        return {
          ...initial,
          ...saved,
          queue,
          originalQueue: (saved.originalQueue ?? []).filter(exists),
          index,
          isOpen: Boolean(saved.isOpen) && index >= 0,
          resumeAt: index >= 0 ? (saved.resumeAt ?? 0) : 0,
        };
      },
      onRehydrateStorage: () => (state) => {
        const song = getSong(state?.queue[state.index]);
        if (song) setProgress(state.resumeAt, song.duration);
      },
    }
  )
);

/** The hymn that is loaded in the player, or null. */
export const useCurrentSong = () => usePlayerStore((state) => getSong(state.queue[state.index]));
