import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import ScreenBackground from '../components/ScreenBackground';
import GradientHeader from '../components/GradientHeader';
import LyricsView from '../components/LyricsView';
import { getCategory, getSong } from '../data/catalog';
import { useBottomSpace } from '../hooks/useBottomSpace';
import { colors, useTheme } from '../theme';

/** Lyrics of a hymn that has no recording yet. */
export default function LyricsScreen({ route }) {
  const theme = useTheme();
  const { t } = useTranslation();
  const bottomSpace = useBottomSpace();
  const song = getSong(route.params.songId);
  if (!song) return null;

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <ScreenBackground />
      <GradientHeader
        title={song.title}
        subtitle={t('lyrics_only')}
        color={getCategory(song.categoryId)?.color ?? colors.primary}
        image={song.cover}
      />
      <LyricsView song={song} follow={false} bottomPadding={bottomSpace} />
    </View>
  );
}

const styles = StyleSheet.create({ screen: { flex: 1 } });
