import React, { useCallback, useMemo, useState } from 'react';
import { Alert, FlatList, StyleSheet, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import AddHymnsSheet from '../components/AddHymnsSheet';
import EmptyState from '../components/EmptyState';
import ScreenBackground from '../components/ScreenBackground';
import GradientHeader from '../components/GradientHeader';
import IconButton from '../components/IconButton';
import NameForm from '../components/NameForm';
import PlayButtons from '../components/PlayButtons';
import Sheet from '../components/Sheet';
import SongRow from '../components/SongRow';
import { ListMusic, Pencil, Plus, Trash2 } from '../components/icons';
import { getSongs } from '../data/catalog';
import { useBottomSpace } from '../hooks/useBottomSpace';
import { useHymnPlayer } from '../hooks/useHymnPlayer';
import { useLibraryStore } from '../store/useLibraryStore';
import { useTheme } from '../theme';

export default function PlaylistScreen({ navigation, route }) {
  const theme = useTheme();
  const { t } = useTranslation();
  const bottomSpace = useBottomSpace();
  const play = useHymnPlayer();
  const { playlistId } = route.params;
  const playlist = useLibraryStore((s) => s.playlists.find((p) => p.id === playlistId));
  const songs = useMemo(() => getSongs(playlist?.songIds ?? []), [playlist]);
  const playSong = useCallback((song) => play(songs, song), [play, songs]);
  const [renaming, setRenaming] = useState(false);
  const [adding, setAdding] = useState(false);
  const { renamePlaylist, deletePlaylist } = useLibraryStore.getState();

  if (!playlist) return <View style={[styles.screen, { backgroundColor: theme.background }]} />;

  const confirmDelete = () =>
    Alert.alert(t('delete_playlist'), t('delete_playlist_confirm', { name: playlist.name }), [
      { text: t('cancel'), style: 'cancel' },
      {
        text: t('delete'),
        style: 'destructive',
        onPress: () => {
          navigation.goBack();
          deletePlaylist(playlistId);
        },
      },
    ]);

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <ScreenBackground />
      <FlatList
        data={songs}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item, index }) => (
          <View style={styles.row}>
            <SongRow song={item} number={index + 1} playlistId={playlistId} onPress={playSong} />
          </View>
        )}
        contentContainerStyle={{ paddingBottom: bottomSpace, flexGrow: 1 }}
        ListHeaderComponent={
          <>
            <GradientHeader
              title={playlist.name}
              subtitle={`${songs.length} ${t('songs')}`}
              actions={
                <>
                  <IconButton icon={Plus} size={22} color="#fff" label={t('add_hymns')} onPress={() => setAdding(true)} />
                  <IconButton icon={Pencil} size={20} color="#fff" label={t('rename_playlist')} onPress={() => setRenaming(true)} />
                  <IconButton icon={Trash2} size={20} color="#fff" label={t('delete_playlist')} onPress={confirmDelete} />
                </>
              }
            />
            <View style={styles.row}>
              <PlayButtons songs={songs} />
            </View>
          </>
        }
        ListEmptyComponent={<EmptyState icon={ListMusic} title={t('playlist_empty')} text={t('playlist_empty_hint')} />}
      />
      <AddHymnsSheet playlistId={playlistId} visible={adding} onClose={() => setAdding(false)} />
      <Sheet visible={renaming} title={t('rename_playlist')} onClose={() => setRenaming(false)}>
        <NameForm
          initialName={playlist.name}
          submitLabel={t('save')}
          onCancel={() => setRenaming(false)}
          onSubmit={(name) => {
            renamePlaylist(playlistId, name);
            setRenaming(false);
          }}
        />
      </Sheet>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  row: { paddingHorizontal: 20 },
});
