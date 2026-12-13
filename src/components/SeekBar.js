import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from './AppText';
import Slider from '@react-native-community/slider';
import { usePlayerStore } from '../store/usePlayerStore';
import { useProgressStore } from '../store/useProgressStore';
import { useTheme } from '../theme';
import { formatTime } from '../utils/format';

export default function SeekBar() {
  const theme = useTheme();
  const position = useProgressStore((s) => s.position);
  const duration = useProgressStore((s) => s.duration);
  // While a finger is on the slider it shows the finger's position, not the music's.
  const [dragging, setDragging] = useState(null);
  const shown = dragging ?? position;

  return (
    <View style={styles.box}>
      <Slider
        style={styles.slider}
        minimumValue={0}
        maximumValue={Math.max(duration, 1)}
        value={position}
        onValueChange={dragging === null ? undefined : setDragging}
        onSlidingStart={setDragging}
        onSlidingComplete={(value) => {
          usePlayerStore.getState().seek(value);
          setDragging(null);
        }}
        minimumTrackTintColor={theme.accent}
        maximumTrackTintColor={theme.isDark ? '#555' : '#bbb'}
        thumbTintColor={theme.accent}
      />
      <View style={styles.times}>
        <Text style={[styles.time, { color: theme.subText }]}>{formatTime(shown)}</Text>
        <Text style={[styles.time, { color: theme.subText }]}>{formatTime(duration)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { marginBottom: 8 },
  slider: { width: '100%', height: 40 },
  times: { flexDirection: 'row', justifyContent: 'space-between', marginTop: -6, paddingHorizontal: 4 },
  time: { fontSize: 11, fontVariant: ['tabular-nums'] },
});
