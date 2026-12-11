import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { usePlayerStore, useCurrentSong } from '../store/usePlayerStore';
import { useProgressStore } from '../store/useProgressStore';
import { useArtistName } from '../hooks/useArtistName';
import { colors, MINI_PLAYER_HEIGHT, useTheme } from '../theme';
import IconButton from './IconButton';
import { Pause, Play, SkipForward, X } from './icons';

/** Floating player shown on every screen except the full player. */
export default function MiniPlayer({ bottom, onOpen }) {
  const theme = useTheme();
  const { t } = useTranslation();
  const artistName = useArtistName();
  const song = useCurrentSong();
  const isOpen = usePlayerStore((s) => s.isOpen);
  const isPlaying = usePlayerStore((s) => s.isPlaying);
  const { togglePlay, next, close } = usePlayerStore.getState();

  if (!song || !isOpen) return null;

  return (
    <View style={[styles.container, { backgroundColor: theme.card, bottom }]}>
      <ProgressLine color={theme.accent} />
      <View style={styles.content}>
        <TouchableOpacity
          style={styles.open}
          activeOpacity={0.8}
          onPress={onOpen}
          accessibilityRole="button"
          accessibilityLabel={`${t('now_playing')}: ${song.title}`}
        >
          <Image source={song.cover} style={styles.cover} resizeMethod="resize" />
          <View style={styles.info}>
            <Text style={[styles.title, { color: theme.text }]} numberOfLines={1}>{song.title}</Text>
            <Text style={[styles.artist, { color: theme.subText }]} numberOfLines={1}>{artistName(song)}</Text>
          </View>
        </TouchableOpacity>
        <IconButton
          icon={isPlaying ? Pause : Play}
          label={t(isPlaying ? 'pause' : 'play')}
          color={theme.text}
          fill={theme.text}
          onPress={togglePlay}
        />
        <IconButton icon={SkipForward} label={t('next')} color={theme.text} fill={theme.text} onPress={next} />
        <IconButton icon={X} label={t('close')} color={theme.subText} size={20} onPress={close} style={styles.close} />
      </View>
    </View>
  );
}

function ProgressLine({ color }) {
  const percent = useProgressStore((s) => (s.duration > 0 ? Math.min(100, (s.position / s.duration) * 100) : 0));
  return (
    <View style={styles.progressBg}>
      <View style={[styles.progressFill, { width: `${percent}%`, backgroundColor: color }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 10,
    right: 10,
    height: MINI_PLAYER_HEIGHT,
    borderRadius: 12,
    overflow: 'hidden',
    boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
  },
  progressBg: { height: 2, backgroundColor: `${colors.primary}22` },
  progressFill: { height: 2 },
  content: { flex: 1, flexDirection: 'row', alignItems: 'center', paddingLeft: 10 },
  open: { flex: 1, flexDirection: 'row', alignItems: 'center', minWidth: 0 },
  cover: { width: 42, height: 42, borderRadius: 6 },
  info: { flex: 1, marginLeft: 12, minWidth: 0 },
  title: { fontSize: 14, fontWeight: 'bold' },
  artist: { fontSize: 12, marginTop: 1 },
  close: { minWidth: 38 },
});
