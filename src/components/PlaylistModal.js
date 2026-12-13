import React, { useState } from 'react';
import { FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { Text } from './AppText';
import { useTranslation } from 'react-i18next';
import { useLibraryStore } from '../store/useLibraryStore';
import { useUiStore } from '../store/useUiStore';
import { useTheme } from '../theme';
import NameForm from './NameForm';
import Sheet, { SheetItem } from './Sheet';
import { Check, ListMusic, Plus } from './icons';

/** Chooses (or creates) the playlist a hymn is added to. */
export default function PlaylistModal() {
  const songId = useUiStore((s) => s.playlistPickerSongId);
  // Mounting fresh each time resets the "create" form.
  return songId === null ? null : <Picker songId={songId} />;
}

function Picker({ songId }) {
  const theme = useTheme();
  const { t } = useTranslation();
  const close = useUiStore((s) => s.closePlaylistPicker);
  const showToast = useUiStore((s) => s.showToast);
  const playlists = useLibraryStore((s) => s.playlists);
  const { createPlaylist, addToPlaylist } = useLibraryStore.getState();
  const [creating, setCreating] = useState(false);

  const add = (playlist) => {
    const added = addToPlaylist(playlist.id, songId);
    showToast(t(added ? 'toast_added' : 'toast_exists', { name: playlist.name }));
    close();
  };

  const create = (name) => {
    createPlaylist(name, [songId]);
    showToast(t('toast_added', { name }));
    close();
  };

  return (
    <Sheet visible title={t('add_to_playlist')} onClose={close}>
      {creating ? (
        <NameForm submitLabel={t('create')} onSubmit={create} onCancel={() => setCreating(false)} />
      ) : (
        <>
          <TouchableOpacity
            style={[styles.create, { borderColor: theme.accent }]}
            onPress={() => setCreating(true)}
            accessibilityRole="button"
          >
            <Plus color={theme.accent} size={20} />
            <Text style={[styles.createText, { color: theme.accent }]}>{t('create_new_playlist')}</Text>
          </TouchableOpacity>
          <FlatList
            data={playlists}
            style={styles.list}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <SheetItem
                icon={ListMusic}
                label={item.name}
                detail={`${item.songIds.length} ${t('songs')}`}
                right={item.songIds.includes(songId) ? <Check color={theme.accent} size={20} /> : null}
                onPress={() => add(item)}
              />
            )}
            ListEmptyComponent={
              <Text style={[styles.empty, { color: theme.subText }]}>{t('no_playlist_till')}</Text>
            }
          />
        </>
      )}
    </Sheet>
  );
}

const styles = StyleSheet.create({
  create: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 12, borderWidth: 1, borderRadius: 8, marginBottom: 10 },
  createText: { marginLeft: 8, fontSize: 16, fontWeight: '500' },
  list: { flexGrow: 0 },
  empty: { fontSize: 15, textAlign: 'center', lineHeight: 22, paddingVertical: 28 },
});
