// Favourites, playlists and listening history. Saved on the phone, ids only.
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getSong } from '../data/catalog';

const RECENT_LIMIT = 20;

export const useLibraryStore = create(
  persist(
    (set, get) => ({
      likedIds: [],
      playlists: [], // [{ id, name, songIds }]
      recentIds: [],
      playCounts: {},
      legacyImported: false,

      toggleLiked: (songId) =>
        set(({ likedIds }) => ({
          likedIds: likedIds.includes(songId)
            ? likedIds.filter((id) => id !== songId)
            : [songId, ...likedIds],
        })),

      recordPlay: (songId) =>
        set(({ recentIds, playCounts }) => ({
          recentIds: [songId, ...recentIds.filter((id) => id !== songId)].slice(0, RECENT_LIMIT),
          playCounts: { ...playCounts, [songId]: (playCounts[songId] ?? 0) + 1 },
        })),

      createPlaylist: (name, songIds = []) => {
        const playlist = { id: `${Date.now()}-${get().playlists.length}`, name, songIds };
        set(({ playlists }) => ({ playlists: [...playlists, playlist] }));
        return playlist;
      },

      renamePlaylist: (playlistId, name) =>
        set(({ playlists }) => ({
          playlists: playlists.map((p) => (p.id === playlistId ? { ...p, name } : p)),
        })),

      deletePlaylist: (playlistId) =>
        set(({ playlists }) => ({ playlists: playlists.filter((p) => p.id !== playlistId) })),

      /** Returns false when the hymn was already in the playlist. */
      addToPlaylist: (playlistId, songId) => {
        const playlist = get().playlists.find((p) => p.id === playlistId);
        if (!playlist || playlist.songIds.includes(songId)) return false;
        set(({ playlists }) => ({
          playlists: playlists.map((p) =>
            p.id === playlistId ? { ...p, songIds: [...p.songIds, songId] } : p
          ),
        }));
        return true;
      },

      removeFromPlaylist: (playlistId, songId) =>
        set(({ playlists }) => ({
          playlists: playlists.map((p) =>
            p.id === playlistId ? { ...p, songIds: p.songIds.filter((id) => id !== songId) } : p
          ),
        })),

      // Test builds made before the rebuild saved whole song objects. Keep people's favourites and playlists.
      importLegacyData: async () => {
        if (get().legacyImported) return;
        const toIds = (songs) =>
          (songs ?? [])
            .map((song) => (song?.id === 'featured_silase' ? 34 : song?.id))
            .filter((id) => getSong(id));
        try {
          const [liked, playlists] = await Promise.all([
            AsyncStorage.getItem('likedSongs'),
            AsyncStorage.getItem('playlists'),
          ]);
          const oldLiked = toIds(JSON.parse(liked ?? '[]'));
          const oldPlaylists = JSON.parse(playlists ?? '[]').map((p) => ({
            id: String(p.id),
            name: p.name,
            songIds: toIds(p.songs),
          }));
          set((state) => ({
            likedIds: [...new Set([...state.likedIds, ...oldLiked])],
            playlists: [...state.playlists, ...oldPlaylists],
            legacyImported: true,
          }));
          await Promise.all(
            ['likedSongs', 'playlists', 'queue'].map((key) => AsyncStorage.removeItem(key))
          );
        } catch (error) {
          console.warn('Could not import data from the previous version', error);
        }
      },
    }),
    { name: 'library-v1', storage: createJSONStorage(() => AsyncStorage) }
  )
);
