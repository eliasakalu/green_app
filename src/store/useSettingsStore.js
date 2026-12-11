import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

function deviceLanguage() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().locale.startsWith('am') ? 'am' : 'en';
  } catch {
    return 'en';
  }
}

export const useSettingsStore = create(
  persist(
    (set) => ({
      isDark: false,
      lightStyle: 'cream', // colour style: 'cream' | 'sky' (light and dark)
      language: deviceLanguage(),
      toggleTheme: () => set((state) => ({ isDark: !state.isDark })),
      setLanguage: (language) => set({ language }),
      setLightStyle: (lightStyle) => set({ lightStyle }),
    }),
    { name: 'settings-v1', storage: createJSONStorage(() => AsyncStorage) }
  )
);
