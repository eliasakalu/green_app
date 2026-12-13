import React, { memo } from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Text } from './AppText';
import { useTranslation } from 'react-i18next';
import { isPlayable } from '../data/catalog';
import { usePlayerStore } from '../store/usePlayerStore';
import { useUiStore } from '../store/useUiStore';
import { useArtistName } from '../hooks/useArtistName';
import { useTheme } from '../theme';
import { formatTime } from '../utils/format';
import IconButton from './IconButton';
import PlayingBars from './PlayingBars';
import { MoreVertical } from './icons';

/**
 * One hymn in a list. `onPress(song)` must be stable (useCallback) so that rows
 * don't all re-render together.
 */
function SongRow({ song, number, playlistId, onPress, right, border = true }) {
  const theme = useTheme();
  const { t } = useTranslation();
  const artistName = useArtistName();
  const isCurrent = usePlayerStore((s) => s.isOpen && s.queue[s.index] === song.id);

  return (
    <TouchableOpacity
      style={[styles.row, border && { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: theme.border }]}
      onPress={() => onPress(song)}
      onLongPress={() => useUiStore.getState().openMenu(song.id, playlistId)}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityLabel={song.title}
    >
      {number !== undefined && (
        <View style={styles.number}>
          {isCurrent ? (
            <PlayingBars color={theme.accent} />
          ) : (
            <Text style={[styles.numberText, { color: theme.subText }]}>{number}</Text>
          )}
        </View>
      )}
      <Image source={song.cover} style={styles.cover} resizeMethod="resize" />
      <View style={styles.info}>
        <Text style={[styles.title, { color: isCurrent ? theme.accent : theme.text }]} numberOfLines={1}>
          {song.title}
        </Text>
        <Text style={[styles.artist, { color: theme.subText }]} numberOfLines={1}>
          {artistName(song)}
        </Text>
      </View>
      <Text style={[styles.duration, { color: theme.subText }]}>
        {isPlayable(song) ? formatTime(song.duration) : t('lyrics_only')}
      </Text>
      {right ?? (
        <IconButton
          icon={MoreVertical}
          label={t('more')}
          color={theme.subText}
          size={20}
          style={styles.more}
          onPress={() => useUiStore.getState().openMenu(song.id, playlistId)}
        />
      )}
    </TouchableOpacity>
  );
}

export default memo(SongRow);

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8 },
  number: { width: 35, alignItems: 'center' },
  numberText: { fontSize: 14, fontWeight: '500' },
  cover: { width: 48, height: 48, borderRadius: 6, marginRight: 12 },
  info: { flex: 1, minWidth: 0 },
  title: { fontSize: 16, fontWeight: '500' },
  artist: { fontSize: 13, marginTop: 2 },
  duration: { fontSize: 12, marginLeft: 10 },
  more: { marginRight: -12 },
});
