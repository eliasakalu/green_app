import React from 'react';
import { useTranslation } from 'react-i18next';
import { getSong, isPlayable } from '../data/catalog';
import { useLibraryStore } from '../store/useLibraryStore';
import { usePlayerStore } from '../store/usePlayerStore';
import { useUiStore } from '../store/useUiStore';
import { colors, useTheme } from '../theme';
import Sheet, { SheetItem } from './Sheet';
import { Heart, ListEnd, ListPlus, ListStart, Trash2 } from './icons';

/** The ⋮ menu of a hymn. Mounted once, opened through useUiStore. */
export default function SongMenu() {
  const { t } = useTranslation();
  const theme = useTheme();
  const menu = useUiStore((s) => s.menu);
  const closeMenu = useUiStore((s) => s.closeMenu);
  const song = menu ? getSong(menu.songId) : null;
  const isLiked = useLibraryStore((s) => Boolean(song) && s.likedIds.includes(song.id));

  if (!song) return null;

  const act = (action, message) => () => {
    closeMenu();
    action();
    if (message) useUiStore.getState().showToast(message);
  };
  const player = usePlayerStore.getState();
  const library = useLibraryStore.getState();

  return (
    <Sheet visible title={song.title} onClose={closeMenu}>
      {isPlayable(song) && (
        <>
          <SheetItem
            icon={ListStart}
            label={t('play_next')}
            onPress={act(() => player.playNextInQueue(song.id), t('toast_play_next'))}
          />
          <SheetItem
            icon={ListEnd}
            label={t('add_to_queue')}
            onPress={act(() => player.addToQueue(song.id), t('toast_queued'))}
          />
        </>
      )}
      <SheetItem
        icon={ListPlus}
        label={t('add_to_playlist')}
        onPress={() => useUiStore.getState().openPlaylistPicker(song.id)}
      />
      <SheetItem
        icon={Heart}
        color={isLiked ? theme.accent : undefined}
        label={t(isLiked ? 'unlike' : 'like')}
        onPress={act(() => library.toggleLiked(song.id), t(isLiked ? 'toast_unliked' : 'toast_liked'))}
      />
      {menu.playlistId && (
        <SheetItem
          icon={Trash2}
          color={colors.danger}
          label={t('remove_from_playlist')}
          onPress={act(() => library.removeFromPlaylist(menu.playlistId, song.id))}
        />
      )}
    </Sheet>
  );
}
