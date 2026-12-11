import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { usePlayerStore } from '../store/usePlayerStore';

const SPEEDS = [420, 300, 510];

/** Little moving equaliser beside the hymn that is playing. */
export default function PlayingBars({ color }) {
  const isPlaying = usePlayerStore((s) => s.isPlaying);
  const bars = useRef(SPEEDS.map(() => new Animated.Value(0.35))).current;

  useEffect(() => {
    if (!isPlaying) return undefined;
    const step = (bar, toValue, duration) =>
      Animated.timing(bar, { toValue, duration, useNativeDriver: true });
    const animations = bars.map((bar, i) =>
      Animated.loop(Animated.sequence([step(bar, 1, SPEEDS[i]), step(bar, 0.35, SPEEDS[i])]))
    );
    animations.forEach((animation) => animation.start());
    return () => animations.forEach((animation) => animation.stop());
  }, [isPlaying, bars]);

  return (
    <View style={styles.bars}>
      {bars.map((bar, i) => (
        <Animated.View key={i} style={[styles.bar, { backgroundColor: color, transform: [{ scaleY: bar }] }]} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  bars: { flexDirection: 'row', alignItems: 'center', gap: 2, height: 16 },
  bar: { width: 3, height: 16, borderRadius: 2 },
});
