import { useTranslation } from 'react-i18next';

// The singers are stored in English in seedData.js; show them in the app language.
const KEYS = {
  'Zefinote Selam Sunday School': 'artist_name',
  Traditional: 'traditional',
};

export function useArtistName() {
  const { t } = useTranslation();
  return (song) => (KEYS[song.artist] ? t(KEYS[song.artist]) : song.artist);
}
