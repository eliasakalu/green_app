// The whole hymn catalogue, built once from seedData.js and kept in memory.
//
// Everything the app saves to the phone (favourites, playlists, queue) refers to
// hymns by id and is looked up here. Bundler asset numbers must never be saved:
// they change with every release and would make old favourites play a wrong hymn.
import { seedData } from './seedData';
import hymnMeta from './hymnMeta.generated.json';
import { latinSkeleton, normalize, scoreHymn } from '../utils/search';
import { splitLyrics } from '../utils/lyrics';

// Lyrics can only follow the music if the timestamps fit the recording.
function hasUsableTimings(lyrics, duration) {
  if (lyrics.length === 0) return false;
  for (let i = 1; i < lyrics.length; i += 1) {
    if (lyrics[i].timestamp < lyrics[i - 1].timestamp) return false;
  }
  return lyrics[lyrics.length - 1].timestamp < duration;
}

const songsById = new Map();
const subcategoriesById = new Map();
const categoriesById = new Map();

export const categories = seedData.categories.map((category) => {
  const subcategories = category.subcategories.map((sub) => {
    const songs = (sub.songs ?? []).map((raw) => {
      const meta = hymnMeta[raw.id];
      const { sung: lyrics, translation } = splitLyrics(raw.lyrics ?? []);
      const duration = meta?.duration ?? 0;
      const song = {
        id: raw.id,
        title: raw.title.trim(),
        artist: raw.artist,
        cover: raw.cover_url,
        audio: raw.audio_url ?? null,
        latin: meta?.latin ?? '',
        duration,
        lyrics,
        translation,
        lyricsSynced: hasUsableTimings(lyrics, duration),
        genre: sub.name,
        categoryId: category.id,
        categoryName: category.name.trim(),
      };
      songsById.set(song.id, song);
      return song;
    });
    const result = {
      id: sub.id,
      name: sub.name,
      image: sub.image,
      categoryId: category.id,
      color: category.color,
      songs,
    };
    subcategoriesById.set(sub.id, result);
    return result;
  });

  const result = {
    id: category.id,
    name: category.name.trim(),
    color: category.color,
    image: category.image,
    subcategories,
    songCount: subcategories.reduce((total, sub) => total + sub.songs.length, 0),
  };
  categoriesById.set(result.id, result);
  return result;
});

export const allSongs = [...songsById.values()];
export const genres = [...new Set(allSongs.map((song) => song.genre))];

export const getSong = (id) => songsById.get(id) ?? null;
export const getSongs = (ids) => ids.map(getSong).filter(Boolean);
export const getCategory = (id) => categoriesById.get(id) ?? null;
export const getSubcategory = (id) => subcategoriesById.get(id) ?? null;
export const getSongsByGenre = (genre) => allSongs.filter((song) => song.genre === genre);
export const isPlayable = (song) => Boolean(song?.audio);

// Built on the first search so it costs nothing at launch.
let searchIndex = null;
const getSearchIndex = () => {
  searchIndex ??= allSongs.map((song) => ({
    song,
    title: normalize(song.title),
    latin: normalize(song.latin),
    latinSkeletons: normalize(song.latin).split(' ').map(latinSkeleton),
    group: normalize(`${song.categoryName} ${song.genre}`),
    lyrics: normalize([...song.lyrics.map((line) => line.text), ...song.translation].join(' ')),
  }));
  return searchIndex;
};

/** Finds hymns by title, romanised title, category or words from the lyrics. */
export function searchSongs(text) {
  const query = normalize(text);
  if (!query) return [];
  const words = query.split(' ');
  return getSearchIndex()
    .map((entry) => ({ song: entry.song, score: scoreHymn(entry, query, words) }))
    .filter((result) => result.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((result) => result.song);
}
