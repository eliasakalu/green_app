import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './locals/en.json';
import am from './locals/am.json';
import { useSettingsStore } from './store/useSettingsStore';

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    am: { translation: am },
  },
  lng: useSettingsStore.getState().language,
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
});

// The settings store is the single source of truth for the language.
useSettingsStore.subscribe((state) => {
  if (state.language !== i18n.language) i18n.changeLanguage(state.language);
});

export default i18n;
