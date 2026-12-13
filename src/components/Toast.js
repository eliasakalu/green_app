import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet } from 'react-native';
import { Text } from './AppText';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useUiStore } from '../store/useUiStore';

const VISIBLE_MS = 2000;

/** Short confirmation message at the top of the screen. */
export default function Toast() {
  const insets = useSafeAreaInsets();
  const toast = useUiStore((s) => s.toast);
  const hideToast = useUiStore((s) => s.hideToast);
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!toast) return undefined;
    const fade = (toValue) => Animated.timing(opacity, { toValue, duration: 180, useNativeDriver: true });
    fade(1).start();
    const timer = setTimeout(() => fade(0).start(({ finished }) => finished && hideToast()), VISIBLE_MS);
    return () => clearTimeout(timer);
  }, [toast, opacity, hideToast]);

  if (!toast) return null;
  return (
    <Animated.View
      style={[styles.toast, { top: insets.top + 12, opacity, pointerEvents: 'none' }]}
      accessibilityLiveRegion="polite"
    >
      <Text style={styles.text} numberOfLines={2}>{toast.text}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  toast: { position: 'absolute', alignSelf: 'center', maxWidth: '85%', backgroundColor: 'rgba(30,30,30,0.95)', borderRadius: 22, paddingHorizontal: 18, paddingVertical: 11, elevation: 12 },
  text: { color: '#fff', fontSize: 14, fontWeight: '700', textAlign: 'center' },
});
