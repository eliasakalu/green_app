import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Text } from './AppText';
import { useTranslation } from 'react-i18next';
import { usePlayerStore } from '../store/usePlayerStore';
import { useProgressStore } from '../store/useProgressStore';
import { useTheme } from '../theme';
import { activeLineIndex } from '../utils/lyrics';

const RESUME_AFTER_MS = 4000; // auto-scroll pauses this long after a manual scroll
const ACTIVE_LINE_AT = 0.35; // where the sung line sits: 0 = top, 1 = bottom

/**
 * Lyrics that follow the music; tapping a line jumps to it. Hymns whose
 * timestamps don't fit the recording are shown as plain text instead.
 * `follow` is false when the hymn shown is not the one playing.
 * Give it key={song.id} so that it starts afresh with each hymn.
 */
export default function LyricsView({ song, follow = true, bottomPadding = 8 }) {
  const theme = useTheme();
  const { t } = useTranslation();
  const synced = follow && song.lyricsSynced;
  // Re-renders only when the line changes, not on every progress tick.
  const active = useProgressStore((s) => (synced ? activeLineIndex(song.lyrics, s.position) : -1));

  const scrollRef = useRef(null);
  const lineTops = useRef([]);
  const height = useRef(0);
  const resumeTimer = useRef(null);
  const [userScrolling, setUserScrolling] = useState(false);

  const scrollToLine = useCallback((index) => {
    const top = lineTops.current[index];
    if (top === undefined) return;
    scrollRef.current?.scrollTo({ y: Math.max(0, top - height.current * ACTIVE_LINE_AT), animated: true });
  }, []);

  useEffect(() => {
    if (active >= 0 && !userScrolling) scrollToLine(active);
  }, [active, userScrolling, scrollToLine]);

  useEffect(() => () => clearTimeout(resumeTimer.current), []);

  const onDragStart = () => {
    clearTimeout(resumeTimer.current);
    setUserScrolling(true);
  };
  const onDragEnd = () => {
    clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => setUserScrolling(false), RESUME_AFTER_MS);
  };

  if (song.lyrics.length === 0 && song.translation.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={{ color: theme.subText, fontSize: 16 }}>{t('no_lyrics')}</Text>
      </View>
    );
  }

  return (
    <View style={styles.wrapper}>
      <ScrollView
        ref={scrollRef}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: 8, paddingBottom: bottomPadding }}
        onLayout={(e) => {
          height.current = e.nativeEvent.layout.height;
        }}
        onScrollBeginDrag={onDragStart}
        onScrollEndDrag={onDragEnd}
        onMomentumScrollEnd={userScrolling ? onDragEnd : undefined}
      >
        {song.lyrics.map((line, index) => {
          const isActive = index === active;
          return (
            <Text
              key={`${song.id}-${index}`}
              suppressHighlighting
              onLayout={(e) => {
                lineTops.current[index] = e.nativeEvent.layout.y;
              }}
              onPress={synced ? () => usePlayerStore.getState().seek(line.timestamp) : undefined}
              style={[
                styles.line,
                { color: isActive ? theme.accent : theme.text },
                synced && !isActive && styles.dim,
                isActive && styles.active,
              ]}
            >
              {line.text}
            </Text>
          );
        })}

        {song.translation.length > 0 && (
          <View style={[styles.translation, { borderColor: theme.border }]}>
            <Text style={[styles.translationLabel, { color: theme.highlight }]}>{t('translation')}</Text>
            <Text style={[styles.translationText, { color: theme.subText }]}>{song.translation.join('\n')}</Text>
          </View>
        )}
      </ScrollView>

      {synced && userScrolling && active >= 0 && (
        <TouchableOpacity
          style={[styles.jump, { backgroundColor: theme.accent }]}
          onPress={() => {
            clearTimeout(resumeTimer.current);
            setUserScrolling(false);
          }}
        >
          <Text style={[styles.jumpText, { color: theme.onAccent }]}>↩ {t('back_to_line')}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { flex: 1 },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  line: { fontSize: 17, fontWeight: '500', lineHeight: 27, textAlign: 'center', paddingHorizontal: 40, paddingVertical: 5 },
  dim: { opacity: 0.4 },
  translation: { marginTop: 18, marginHorizontal: 40, paddingTop: 14, borderTopWidth: StyleSheet.hairlineWidth },
  translationLabel: { fontSize: 12, fontWeight: '700', letterSpacing: 1, textAlign: 'center', marginBottom: 6 },
  translationText: { fontSize: 15, lineHeight: 24, fontStyle: 'italic', textAlign: 'center' },
  active: { fontWeight: '700' },
  jump: { position: 'absolute', bottom: 10, alignSelf: 'center', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20 },
  jumpText: { fontSize: 13, fontWeight: 'bold' },
});
