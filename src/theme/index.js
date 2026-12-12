import { useSettingsStore } from '../store/useSettingsStore';

export const colors = {
  primary: '#1d5eb9',
  danger: '#E91429',
  gold: '#C9A84C',
  brand: '#0A255C',
};

// Two colour styles, each with a light and a dark version; chosen in About → Settings.
// `highlight` is the decoration colour (gold lines, borders, the emblem) and
// `highlightOnPhoto` a brighter version of it for text on photo headers.
export const THEMES = {
  cream: {
    swatch: ['#FBF7EE', '#E9D7A8'],
    light: {
      isDark: false,
      background: '#FBF7EE', // warm ivory
      backgroundEnd: '#F1E5CB',
      card: '#F3EBDC',
      text: '#16130D',
      subText: '#62594A',
      border: '#E4D9C3',
      input: '#F0E7D6',
      accent: '#8A6A1C',
      onAccent: '#FFFFFF', // text and icons on the accent colour
      highlight: '#B8922F',
      highlightOnPhoto: '#E7C873',
      emblemOpacity: 0.09,
    },
    dark: {
      isDark: true,
      background: '#0B1220', // navy-black from the logo, with gold
      backgroundEnd: '#1A1A20',
      card: '#151E30',
      text: '#FFFFFF',
      subText: '#A9B1C2',
      border: '#222D42',
      input: '#1B2538',
      accent: '#E0BE62',
      onAccent: '#1A1405', // text and icons on the accent colour
      highlight: colors.gold,
      highlightOnPhoto: '#E7C873',
      emblemOpacity: 0.07,
    },
  },
  sky: {
    swatch: ['#F5F9FE', '#B9D3F0'],
    light: {
      isDark: false,
      background: '#F5F9FE', // pale morning sky
      backgroundEnd: '#D9E8F8',
      card: '#E8F0FA',
      text: '#0E1726',
      subText: '#4E5D70',
      border: '#D2E0F0',
      input: '#E4EDF8',
      accent: colors.primary,
      onAccent: '#FFFFFF', // text and icons on the accent colour
      highlight: '#3D7CCB',
      highlightOnPhoto: '#9CC6FF',
      emblemOpacity: 0.07,
    },
    dark: {
      isDark: true,
      background: '#07111E', // night sky
      backgroundEnd: '#0D2A4A',
      card: '#10202F',
      text: '#FFFFFF',
      subText: '#A3B4C8',
      border: '#1B3046',
      input: '#152738',
      accent: '#6FA8F5',
      onAccent: '#06182E', // text and icons on the accent colour
      highlight: '#5B9BF0',
      highlightOnPhoto: '#9CC6FF',
      emblemOpacity: 0.08,
    },
  },
};

export const TAB_BAR_HEIGHT = 58; // the tab row, without the phone's own navigation bar
export const MINI_PLAYER_HEIGHT = 56;

export const useTheme = () =>
  useSettingsStore((state) => {
    const style = THEMES[state.lightStyle] ?? THEMES.cream;
    return state.isDark ? style.dark : style.light;
  });
