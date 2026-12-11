import React, { useCallback, useMemo } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import EmptyState from '../components/EmptyState';
import ScreenBackground from '../components/ScreenBackground';
import GradientHeader from '../components/GradientHeader';
import PlayButtons from '../components/PlayButtons';
import SongRow from '../components/SongRow';
import { getCategory, getSubcategory } from '../data/catalog';
import { useBottomSpace } from '../hooks/useBottomSpace';
import { useHymnPlayer } from '../hooks/useHymnPlayer';
import { colors, useTheme } from '../theme';

export default function SongListScreen({ route }) {
  const theme = useTheme();
  const { t } = useTranslation();
  const bottomSpace = useBottomSpace();
  const play = useHymnPlayer();
  const subcategory = getSubcategory(route.params.subcategoryId);
  const songs = useMemo(() => subcategory?.songs ?? [], [subcategory]);
  const playSong = useCallback((song) => play(songs, song), [play, songs]);

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <ScreenBackground />
      <FlatList
        data={songs}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item, index }) => (
          <View style={styles.row}>
            <SongRow song={item} number={index + 1} onPress={playSong} />
          </View>
        )}
        initialNumToRender={12}
        contentContainerStyle={{ paddingBottom: bottomSpace, flexGrow: 1 }}
        ListHeaderComponent={
          <>
            <GradientHeader
              title={subcategory?.name ?? ''}
              subtitle={`${getCategory(subcategory?.categoryId)?.name ?? ''} · ${songs.length} ${t('songs')}`}
              color={subcategory?.color ?? colors.primary}
              image={subcategory?.image}
            />
            <View style={styles.row}>
              <PlayButtons songs={songs} />
            </View>
          </>
        }
        ListEmptyComponent={<EmptyState title={t('no_songs')} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  row: { paddingHorizontal: 20 },
});
