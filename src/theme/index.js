import { useSettingsStore } from '../store/useSettingsStore';

export const colors = {
  primary: '#1d5eb9',
  play: '#1DB954',
  danger: '#E91429',
  gold: '#C9A84C',
  brand: '#0A255C',
};

const dark = {
  isDark: true,
  background: '#121212',
  card: '#181818',
  text: '#FFFFFF',
  subText: '#B3B3B3',
  border: '#282828',
  input: '#282828',
  accent: '#5b9bf0', // primary is too dim for text on a dark background
};

const light = {
  isDark: false,
  background: '#FFFFFF',
  card: '#F1F1F1',
  text: '#000000',
  subText: '#555555',
  border: '#E0E0E0',
  input: '#F1F1F1',
  accent: colors.primary,
};

export const TAB_BAR_HEIGHT = 66; // without the phone's own navigation bar
export const MINI_PLAYER_HEIGHT = 62;

export const useTheme = () => useSettingsStore((state) => (state.isDark ? dark : light));
