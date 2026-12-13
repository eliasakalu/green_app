import AsyncStorage from '@react-native-async-storage/async-storage';
import { mockPlayer, mockStatus } from 'expo-audio';
import { allSongs, getSong, isPlayable } from '../data/catalog';
import { useLibraryStore } from '../store/useLibraryStore';
import { SLEEP_AT_END, usePlayerStore } from '../store/usePlayerStore';
import { useProgressStore } from '../store/useProgressStore';

const songs = [1, 2, 3, 4].map(getSong);
const player = () => usePlayerStore.getState();
const currentId = () => player().queue[player().index];

beforeEach(() => {
  player().close();
  usePlayerStore.setState({ queue: [], originalQueue: [], index: -1, repeat: 'off', shuffle: false, sleepAt: null, resumeAt: 0 });
  useProgressStore.setState({ position: 0, duration: 0 });
  jest.clearAllMocks();
});

describe('playing a list', () => {
  it('starts at the tapped hymn and moves both ways', () => {
    player().playSongs(songs, 2);
    expect(currentId()).toBe(2);
    expect(mockPlayer.replace).toHaveBeenLastCalledWith(getSong(2).audio);
    player().next();
    expect(currentId()).toBe(3);
    player().previous();
    player().previous();
    expect(currentId()).toBe(1); // hymns before the tapped one are reachable too
  });

  it('goes to the last hymn chosen when skipping quickly', () => {
    player().playSongs(songs, 1);
    player().next();
    player().next();
    player().next();
    expect(currentId()).toBe(4);
    expect(mockPlayer.replace).toHaveBeenLastCalledWith(getSong(4).audio);
  });

  it('skips hymns that have no recording', () => {
    const lyricsOnly = allSongs.find((song) => !isPlayable(song));
    player().playSongs([lyricsOnly, songs[0]]);
    expect(player().queue).toEqual([1]);
  });

  it('does not restart the hymn that is already playing', () => {
    player().playSongs(songs, 2);
    player().playSongs(songs, 2);
    expect(mockPlayer.replace).toHaveBeenCalledTimes(1);
  });

  it('plays again after the mini player was closed', () => {
    player().playSongs(songs, 2);
    player().close();
    player().playSongs(songs, 2);
    expect(mockPlayer.replace).toHaveBeenCalledTimes(2);
    expect(player()).toMatchObject({ isPlaying: true, isOpen: true });
  });

  it('"previous" restarts the hymn after a few seconds', () => {
    player().playSongs(songs, 2);
    mockStatus({ currentTime: 10, duration: 40 });
    player().previous();
    expect(currentId()).toBe(2);
    expect(mockPlayer.seekTo).toHaveBeenLastCalledWith(0);
  });
});

describe('when a hymn ends', () => {
  it('plays the next one, and stops after the last', () => {
    player().playSongs(songs, 3);
    mockStatus({ didJustFinish: true });
    expect(currentId()).toBe(4);
    mockStatus({ didJustFinish: true });
    expect(currentId()).toBe(4);
    expect(player().isPlaying).toBe(false);
  });

  it('repeats one or all', () => {
    player().playSongs(songs, 4);
    player().cycleRepeat(); // all
    mockStatus({ didJustFinish: true });
    expect(currentId()).toBe(1);
    player().cycleRepeat(); // one
    mockStatus({ didJustFinish: true });
    expect(currentId()).toBe(1);
  });

  it('stops if the sleep timer says so', () => {
    player().playSongs(songs, 1);
    player().setSleepTimer(SLEEP_AT_END);
    mockStatus({ didJustFinish: true });
    expect(currentId()).toBe(1);
    expect(player()).toMatchObject({ isPlaying: false, sleepAt: null });
  });
});

describe('queue', () => {
  it('can be added to, reordered and emptied without changing the music', () => {
    player().playSongs(songs.slice(0, 3), 2);
    player().addToQueue(4);
    player().playNextInQueue(1);
    expect(player().queue).toEqual([2, 1, 3, 4]);
    player().removeFromQueue(1);
    player().removeFromQueue(2); // the playing hymn stays
    expect(player().queue).toEqual([2, 3, 4]);
    player().clearUpcoming();
    expect(player().queue).toEqual([2]);
    expect(currentId()).toBe(2);
    expect(mockPlayer.replace).toHaveBeenCalledTimes(1);
  });

  it('shuffle keeps the current hymn, and can be undone', () => {
    player().playSongs(songs, 3);
    player().toggleShuffle();
    expect(currentId()).toBe(3);
    expect([...player().queue].sort()).toEqual([1, 2, 3, 4]);
    player().toggleShuffle();
    expect(player().queue).toEqual([1, 2, 3, 4]);
    expect(currentId()).toBe(3);
  });
});

describe('sleep timer', () => {
  it('pauses when the time is up', () => {
    player().playSongs(songs, 1);
    player().setSleepTimer(10);
    mockStatus({ currentTime: 1 });
    expect(player().isPlaying).toBe(true);
    const now = Date.now();
    jest.spyOn(Date, 'now').mockReturnValue(now + 11 * 60000);
    mockStatus({ currentTime: 2 });
    expect(mockPlayer.pause).toHaveBeenCalled();
    expect(player()).toMatchObject({ isPlaying: false, sleepAt: null });
    Date.now.mockRestore();
  });
});

describe('library', () => {
  it('keeps favourites and playlists saved by the old test builds', async () => {
    await AsyncStorage.setItem('likedSongs', JSON.stringify([{ id: 5, audio_url: 123 }, { id: 'featured_silase' }, { id: 99999 }]));
    await AsyncStorage.setItem('playlists', JSON.stringify([{ id: '7', name: 'Mine', songs: [{ id: 1 }], song_count: 1 }]));
    await useLibraryStore.getState().importLegacyData();
    expect(useLibraryStore.getState().likedIds).toEqual([5, 34]);
    expect(useLibraryStore.getState().playlists).toEqual([{ id: '7', name: 'Mine', songIds: [1] }]);
    expect(await AsyncStorage.getItem('likedSongs')).toBeNull();
  });

  it('does not add a hymn to a playlist twice', () => {
    const { createPlaylist, addToPlaylist } = useLibraryStore.getState();
    const { id } = createPlaylist('Sunday');
    expect(addToPlaylist(id, 1)).toBe(true);
    expect(addToPlaylist(id, 1)).toBe(false);
  });
});

describe('texts', () => {
  it('exist in both languages', () => {
    const keys = (file) => Object.keys(require(`../locals/${file}.json`)).sort();
    expect(keys('am')).toEqual(keys('en'));
  });
});
