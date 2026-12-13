import React from 'react';
import { Text as NativeText, TextInput as NativeTextInput } from 'react-native';
import { useSettingsStore } from '../store/useSettingsStore';

// English uses Figtree, a free font bundled with the app (see assets/fonts and
// the expo-font plugin in app.json). Amharic keeps the phone's own Ethiopic font,
// and Amharic letters inside English text fall back to it automatically.
const ENGLISH_FONT = { fontFamily: 'Figtree' };

function useFont() {
  return useSettingsStore((state) => (state.language === 'en' ? ENGLISH_FONT : null));
}

export function Text({ style, ...props }) {
  const font = useFont();
  return <NativeText {...props} style={font ? [font, style] : style} />;
}

export function TextInput({ style, ...props }) {
  const font = useFont();
  return <NativeTextInput {...props} style={font ? [font, style] : style} />;
}
