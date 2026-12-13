import React, { useState } from 'react';
import { Image, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Text } from '../components/AppText';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import PageTitle from '../components/PageTitle';
import ScreenBackground from '../components/ScreenBackground';
import IconButton from '../components/IconButton';
import NameForm from '../components/NameForm';
import Sheet from '../components/Sheet';
import { ChevronRight, Heart, Library, ListMusic, Play, PlusCircle } from '../components/icons';
import { categories, getSongs } from '../data/catalog';
import { useBottomSpace } from '../hooks/useBottomSpace';
import { useHymnPlayer } from '../hooks/useHymnPlayer';
import { useLibraryStore } from '../store/useLibraryStore';
import { useUiStore } from '../store/useUiStore';
import { colors, useTheme } from '../theme';

export default function LibraryScreen({ navigation }) {
  const theme = useTheme();
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const bottomSpace = useBottomSpace();
  const play = useHymnPlayer();
  const likedCount = useLibraryStore((s) => s.likedIds.length);
  const playlists = useLibraryStore((s) => s.playlists);
  const [creating, setCreating] = useState(false);

  const create = (name) => {
    useLibraryStore.getState().createPlaylist(name);
    setCreating(false);
    useUiStore.getState().showToast(t('toast_created'));
  };

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <ScreenBackground />
      <ScrollView
        contentContainerStyle={{ paddingTop: insets.top + 16, paddingBottom: bottomSpace, paddingHorizontal: 20 }}
        showsVerticalScrollIndicator={false}
      >
        <PageTitle title={t('your_library')} icon={Library} style={styles.headerTitle} />

        <Card style={styles.liked} onPress={() => navigation.navigate('LikedSongs')}>
          <View style={[styles.likedIcon, { backgroundColor: colors.primary }]}>
            <Heart color="#fff" size={28} fill="#fff" />
          </View>
          <CardText title={t('liked_hyms')} detail={`${likedCount} ${t('songs')}`} large />
          <ChevronRight color={theme.subText} size={20} />
        </Card>

        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>{t('your_playlist')}</Text>
          <IconButton icon={PlusCircle} label={t('create_new_playlist')} color={theme.accent} onPress={() => setCreating(true)} style={styles.add} />
        </View>

        {playlists.length === 0 ? (
          <TouchableOpacity
            style={[styles.emptyPlaylists, { backgroundColor: theme.card }]}
            onPress={() => setCreating(true)}
          >
            <PlusCircle color={theme.subText} size={40} />
            <Text style={[styles.emptyText, { color: theme.subText }]}>{t('create_your_playlist')}</Text>
          </TouchableOpacity>
        ) : (
          playlists.map((playlist) => (
            <Card key={playlist.id} onPress={() => navigation.navigate('Playlist', { playlistId: playlist.id })}>
              <View style={[styles.cardIcon, { backgroundColor: `${colors.primary}33` }]}>
                <ListMusic color={theme.accent} size={24} />
              </View>
              <CardText title={playlist.name} detail={`${playlist.songIds.length} ${t('songs')}`} />
              {playlist.songIds.length > 0 && (
                <IconButton
                  icon={Play}
                  size={20}
                  color={theme.subText}
                  label={`${t('play')} ${playlist.name}`}
                  onPress={() => play(getSongs(playlist.songIds))}
                />
              )}
            </Card>
          ))
        )}

        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>{t('all_categories')}</Text>
        </View>
        {categories.map((category) => (
          <Card key={category.id} onPress={() => navigation.navigate('Category', { categoryId: category.id })}>
            <Image source={category.image} style={styles.cardIcon} resizeMethod="resize" />
            <CardText
              title={category.name}
              detail={`${category.subcategories.length} ${t('collections')} · ${category.songCount} ${t('songs')}`}
            />
            <ChevronRight color={theme.subText} size={18} />
          </Card>
        ))}
      </ScrollView>

      <Sheet visible={creating} title={t('create_new_playlist')} onClose={() => setCreating(false)}>
        <NameForm submitLabel={t('create')} onSubmit={create} onCancel={() => setCreating(false)} />
      </Sheet>
    </View>
  );
}

function Card({ style, onPress, children }) {
  const theme = useTheme();
  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: theme.card }, style]}
      onPress={onPress}
      accessibilityRole="button"
    >
      {children}
    </TouchableOpacity>
  );
}

function CardText({ title, detail, large = false }) {
  const theme = useTheme();
  return (
    <View style={styles.cardText}>
      <Text style={[styles.cardTitle, large && styles.cardTitleLarge, { color: theme.text }]} numberOfLines={1}>{title}</Text>
      <Text style={[styles.cardDetail, { color: theme.subText }]}>{detail}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  headerTitle: { marginBottom: 20 },
  card: { flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: 12, marginBottom: 12 },
  cardIcon: { width: 50, height: 50, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  cardText: { flex: 1, minWidth: 0 },
  cardTitle: { fontSize: 16, fontWeight: 'bold' },
  cardTitleLarge: { fontSize: 18 },
  cardDetail: { fontSize: 12, marginTop: 4 },
  liked: { borderRadius: 15, marginBottom: 8 },
  likedIcon: { width: 60, height: 60, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', minHeight: 44, marginTop: 8, marginBottom: 6 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold' },
  add: { marginRight: -10 },
  emptyPlaylists: { alignItems: 'center', justifyContent: 'center', padding: 34, borderRadius: 15, marginBottom: 8 },
  emptyText: { fontSize: 16, marginTop: 10, textAlign: 'center' },
});
