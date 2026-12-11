import React, { useState } from 'react';
import { Image, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import EmptyState from '../components/EmptyState';
import IconButton from '../components/IconButton';
import LyricsView from '../components/LyricsView';
import PressableScale from '../components/PressableScale';
import SeekBar from '../components/SeekBar';
import SleepTimerSheet from '../components/SleepTimerSheet';
import {
  ChevronDown, Heart, ListMusic, Maximize2, Minimize2, MoreVertical, Music, Pause, Play,
  PlusCircle, Repeat, Repeat1, Shuffle, SkipBack, SkipForward, Timer,
} from '../components/icons';
import { useArtistName } from '../hooks/useArtistName';
import { useLibraryStore } from '../store/useLibraryStore';
import { useCurrentSong, usePlayerStore } from '../store/usePlayerStore';
import { useUiStore } from '../store/useUiStore';
import { colors, useTheme } from '../theme';

export default function PlayerScreen({ navigation }) {
  const theme = useTheme();
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const artistName = useArtistName();

  const song = useCurrentSong();
  const isLiked = useLibraryStore((s) => Boolean(song) && s.likedIds.includes(song.id));
  const sleepOn = usePlayerStore((s) => s.sleepAt !== null);
  const [bigLyrics, setBigLyrics] = useState(false);
  const [showTimer, setShowTimer] = useState(false);

  if (!song) {
    return (
      <View style={[styles.screen, { backgroundColor: theme.background, paddingTop: insets.top }]}>
        <IconButton icon={ChevronDown} label={t('close')} color={theme.text} onPress={() => navigation.goBack()} />
        <EmptyState icon={Music} title={t('empty_queue')} text={t('next_hymn_add')} />
      </View>
    );
  }

  const artSize = Math.min(width * 0.65, height * 0.3);

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <LinearGradient
        colors={[`${colors.primary}${theme.isDark ? 'CC' : '99'}`, theme.background]}
        style={StyleSheet.absoluteFill}
      />

      <View style={[styles.content, { paddingTop: insets.top, paddingBottom: insets.bottom + 12 }]}>
        <View style={styles.header}>
          <IconButton icon={ChevronDown} size={28} label={t('close')} color={theme.text} onPress={() => navigation.goBack()} />
          <View style={styles.headerCenter}>
            <Text style={[styles.headerLabel, { color: theme.text }]}>{t('now_playing')}</Text>
            <Text style={[styles.headerCategory, { color: theme.text }]} numberOfLines={1}>{song.categoryName}</Text>
          </View>
          <IconButton
            icon={MoreVertical}
            label={t('more')}
            color={theme.text}
            onPress={() => useUiStore.getState().openMenu(song.id)}
          />
        </View>

        {!bigLyrics && (
          <Image
            source={song.cover}
            style={[styles.artwork, { width: artSize, height: artSize }]}
            accessibilityIgnoresInvertColors
          />
        )}

        <View style={styles.songInfo}>
          <Text style={[styles.trackName, { color: theme.text }]} numberOfLines={2}>{song.title}</Text>
          <Text style={[styles.artistName, { color: theme.subText }]} numberOfLines={1}>{artistName(song)}</Text>
        </View>

        <View style={styles.lyricsArea}>
          <LyricsView key={song.id} song={song} />
          {song.lyrics.length > 0 && (
            <IconButton
              icon={bigLyrics ? Minimize2 : Maximize2}
              size={18}
              label={t(bigLyrics ? 'shrink_lyrics' : 'expand_lyrics')}
              color={theme.subText}
              style={styles.expand}
              onPress={() => setBigLyrics(!bigLyrics)}
            />
          )}
        </View>

        <View style={styles.footer}>
          <SeekBar />
          <Controls />
          <View style={styles.actions}>
            <IconButton
              icon={Heart}
              label={t(isLiked ? 'unlike' : 'like')}
              color={isLiked ? theme.accent : theme.text}
              fill={isLiked ? theme.accent : 'none'}
              onPress={() => useLibraryStore.getState().toggleLiked(song.id)}
            />
            <IconButton
              icon={PlusCircle}
              label={t('add_to_playlist')}
              color={theme.text}
              onPress={() => useUiStore.getState().openPlaylistPicker(song.id)}
            />
            <IconButton
              icon={Timer}
              label={t('sleep_timer')}
              color={sleepOn ? theme.accent : theme.text}
              onPress={() => setShowTimer(true)}
            />
            <IconButton
              icon={ListMusic}
              label={t('queue')}
              color={theme.text}
              onPress={() => navigation.navigate('Queue')}
            />
          </View>
        </View>
      </View>

      <SleepTimerSheet visible={showTimer} onClose={() => setShowTimer(false)} />
    </View>
  );
}

function Controls() {
  const theme = useTheme();
  const { t } = useTranslation();
  const isPlaying = usePlayerStore((s) => s.isPlaying);
  const shuffle = usePlayerStore((s) => s.shuffle);
  const repeat = usePlayerStore((s) => s.repeat);
  const hasNext = usePlayerStore((s) => s.index < s.queue.length - 1 || s.repeat === 'all');
  const { togglePlay, next, previous, toggleShuffle, cycleRepeat } = usePlayerStore.getState();
  const PlayIcon = isPlaying ? Pause : Play;

  return (
    <View style={styles.controls}>
      <IconButton
        icon={Shuffle}
        size={22}
        label={t('shuffle')}
        accessibilityState={{ selected: shuffle }}
        color={shuffle ? theme.accent : theme.subText}
        onPress={toggleShuffle}
      />
      <IconButton icon={SkipBack} size={32} label={t('previous')} color={theme.text} fill={theme.text} onPress={previous} />
      <PressableScale
        style={[styles.playBtn, { backgroundColor: theme.text }]}
        accessibilityLabel={t(isPlaying ? 'pause' : 'play')}
        onPress={togglePlay}
      >
        <PlayIcon color={theme.background} fill={theme.background} size={30} style={!isPlaying && styles.playIcon} />
      </PressableScale>
      <IconButton
        icon={SkipForward}
        size={32}
        label={t('next')}
        color={theme.text}
        fill={theme.text}
        style={!hasNext && styles.disabled}
        disabled={!hasNext}
        onPress={next}
      />
      <IconButton
        icon={repeat === 'one' ? Repeat1 : Repeat}
        size={22}
        label={t(`repeat_${repeat}`)}
        color={repeat === 'off' ? theme.subText : theme.accent}
        onPress={cycleRepeat}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { flex: 1, width: '100%', maxWidth: 560, alignSelf: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingTop: 6 },
  headerCenter: { flex: 1, alignItems: 'center' },
  headerLabel: { fontSize: 10, fontWeight: 'bold', letterSpacing: 1, opacity: 0.75 },
  headerCategory: { fontSize: 12, fontWeight: 'bold', marginTop: 1 },
  artwork: { alignSelf: 'center', marginTop: 14, borderRadius: 20 },
  songInfo: { alignItems: 'center', paddingHorizontal: 24, marginTop: 14 },
  trackName: { fontSize: 20, fontWeight: '700', textAlign: 'center' },
  artistName: { fontSize: 14, marginTop: 4, fontWeight: '500' },
  lyricsArea: { flex: 1, marginTop: 10, marginBottom: 4 },
  expand: { position: 'absolute', right: 6, top: 0 },
  footer: { paddingHorizontal: 20 },
  controls: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  playBtn: { width: 66, height: 66, borderRadius: 33, justifyContent: 'center', alignItems: 'center' },
  playIcon: { marginLeft: 4 },
  disabled: { opacity: 0.3 },
  actions: { flexDirection: 'row', justifyContent: 'space-evenly', marginTop: 14 },
});
