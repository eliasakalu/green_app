import { useSettingsStore } from '../store/useSettingsStore';

export const colors = {
  primary: '#1d5eb9',
  play: '#1DB954',
  danger: '#E91429',
  gold: '#C9A84C',
  goldLight: '#E7C873', // gold that stays readable on the church photo
  brand: '#0A255C',
};

const dark = {
  isDark: true,
  background: '#0B1220', // navy-black, from the logo
  backgroundEnd: '#0F1E3D',
  card: '#151E30',
  text: '#FFFFFF',
  subText: '#A9B1C2',
  border: '#222D42',
  input: '#1B2538',
  accent: '#5b9bf0', // primary is too dim for text on a dark background
  emblem: colors.gold,
  emblemOpacity: 0.07,
  tint: colors.gold, // soft accent for cards
};

// Two light looks; people choose in About → Settings.
export const LIGHT_STYLES = {
  cream: {
    isDark: false,
    background: '#FBF7EE', // warm ivory
    backgroundEnd: '#F1E5CB',
    card: '#F3EBDC',
    text: '#16130D',
    subText: '#62594A',
    border: '#E4D9C3',
    input: '#F0E7D6',
    accent: colors.primary,
    emblem: '#B08A2E',
    tint: colors.gold,
    emblemOpacity: 0.09,
    swatch: ['#FBF7EE', '#E9D7A8'],
  },
  sky: {
    isDark: false,
    background: '#F5F9FE', // pale morning sky
    backgroundEnd: '#D9E8F8',
    card: '#E8F0FA',
    text: '#0E1726',
    subText: '#4E5D70',
    border: '#D2E0F0',
    input: '#E4EDF8',
    accent: colors.primary,
    emblem: colors.primary,
    tint: colors.primary,
    emblemOpacity: 0.07,
    swatch: ['#F5F9FE', '#B9D3F0'],
  },
};

export const TAB_BAR_HEIGHT = 66; // without the phone's own navigation bar
export const MINI_PLAYER_HEIGHT = 62;

export const useTheme = () =>
  useSettingsStore((state) => (state.isDark ? dark : LIGHT_STYLES[state.lightStyle] ?? LIGHT_STYLES.cream));
