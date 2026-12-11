import React, { useCallback, useMemo } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import EmptyState from '../components/EmptyState';
import ScreenBackground from '../components/ScreenBackground';
import GradientHeader from '../components/GradientHeader';
import PlayButtons from '../components/PlayButtons';
import SongRow from '../components/SongRow';
import { Heart } from '../components/icons';
import { getSongs } from '../data/catalog';
import { useBottomSpace } from '../hooks/useBottomSpace';
import { useHymnPlayer } from '../hooks/useHymnPlayer';
import { useLibraryStore } from '../store/useLibraryStore';
import { colors, useTheme } from '../theme';

export default function LikedSongsScreen() {
  const theme = useTheme();
  const { t } = useTranslation();
  const bottomSpace = useBottomSpace();
  const play = useHymnPlayer();
  const likedIds = useLibraryStore((s) => s.likedIds);
  const songs = useMemo(() => getSongs(likedIds), [likedIds]);
  const playSong = useCallback((song) => play(songs, song), [play, songs]);

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <ScreenBackground />
      <FlatList
        data={songs}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <SongRow song={item} onPress={playSong} />
          </View>
        )}
        contentContainerStyle={{ paddingBottom: bottomSpace, flexGrow: 1 }}
        ListHeaderComponent={
          <>
            <GradientHeader title={t('liked_hyms')} subtitle={`${songs.length} ${t('songs')}`} color={colors.danger}>
              <View style={styles.icon}>
                <Heart color={colors.danger} size={40} fill={colors.danger} />
              </View>
            </GradientHeader>
            <View style={styles.row}>
              <PlayButtons songs={songs} color={colors.primary} />
            </View>
          </>
        }
        ListEmptyComponent={<EmptyState icon={Heart} title={t('no_liked_yet')} text={t('press_the_heart_icon')} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  row: { paddingHorizontal: 20 },
  icon: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#fff', alignSelf: 'center', justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
});
