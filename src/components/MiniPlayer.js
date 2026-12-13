import React from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Text } from './AppText';
import { useTranslation } from 'react-i18next';
import { usePlayerStore, useCurrentSong } from '../store/usePlayerStore';
import { useProgressStore } from '../store/useProgressStore';
import { useArtistName } from '../hooks/useArtistName';
import { MINI_PLAYER_HEIGHT, useTheme } from '../theme';
import IconButton from './IconButton';
import { Pause, Play, SkipForward, X } from './icons';

/**
 * Now-playing card that sits on top of the tabs, tinted by the hymn's own
 * picture like Spotify's. Tapping it opens the full player.
 */
export default function MiniPlayer({ onOpen }) {
  const theme = useTheme();
  const { t } = useTranslation();
  const artistName = useArtistName();
  const song = useCurrentSong();
  const isOpen = usePlayerStore((s) => s.isOpen);
  const isPlaying = usePlayerStore((s) => s.isPlaying);
  const { togglePlay, next, close } = usePlayerStore.getState();

  if (!song || !isOpen) return null;

  return (
    <View style={[styles.card, { backgroundColor: theme.card }]}>
      {/* The blurred picture under a veil of the card colour gives each hymn its own tint. */}
      <Image source={song.cover} blurRadius={18} resizeMethod="resize" style={styles.tint} />
      <View style={[StyleSheet.absoluteFill, { backgroundColor: theme.card, opacity: theme.isDark ? 0.72 : 0.8 }]} />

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
          size={22}
          onPress={togglePlay}
          style={styles.button}
        />
        <IconButton icon={SkipForward} label={t('next')} color={theme.text} fill={theme.text} size={20} onPress={next} style={styles.button} />
        <IconButton icon={X} label={t('close')} color={theme.subText} size={18} onPress={close} style={styles.button} />
      </View>

      <ProgressLine color={theme.accent} track={`${theme.text}22`} />
    </View>
  );
}

function ProgressLine({ color, track }) {
  const percent = useProgressStore((s) => (s.duration > 0 ? Math.min(100, (s.position / s.duration) * 100) : 0));
  return (
    <View style={[styles.progress, { backgroundColor: track }]}>
      <View style={[styles.progressFill, { width: `${percent}%`, backgroundColor: color }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    height: MINI_PLAYER_HEIGHT,
    marginHorizontal: 8,
    marginBottom: 4,
    borderRadius: 10,
    overflow: 'hidden',
    boxShadow: '0 2px 8px rgba(0,0,0,0.25)',
  },
  tint: { ...StyleSheet.absoluteFillObject, width: '100%', height: '100%', transform: [{ scale: 1.6 }] },
  content: { flex: 1, flexDirection: 'row', alignItems: 'center', paddingLeft: 8, paddingRight: 2 },
  open: { flex: 1, flexDirection: 'row', alignItems: 'center', minWidth: 0 },
  cover: { width: 40, height: 40, borderRadius: 5 },
  info: { flex: 1, marginLeft: 10, minWidth: 0 },
  title: { fontSize: 13.5, fontWeight: '700' },
  artist: { fontSize: 12, marginTop: 2 },
  button: { minWidth: 40 },
  progress: { position: 'absolute', left: 8, right: 8, bottom: 0, height: 2, borderRadius: 1, overflow: 'hidden' },
  progressFill: { height: 2 },
});
