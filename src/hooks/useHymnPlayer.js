import { useCallback } from 'react';
import { useNavigation } from '@react-navigation/native';
import { isPlayable } from '../data/catalog';
import { usePlayerStore } from '../store/usePlayerStore';

/**
 * Returns play(songs, song): plays the list starting at `song` and opens the
 * player. A hymn without a recording opens its lyrics instead.
 */
export function useHymnPlayer() {
  const navigation = useNavigation();
  return useCallback(
    (songs, song) => {
      if (song && !isPlayable(song)) {
        navigation.navigate('Lyrics', { songId: song.id });
        return;
      }
      if (!songs.some(isPlayable)) return;
      usePlayerStore.getState().playSongs(songs, song?.id);
      navigation.navigate('Player');
    },
    [navigation]
  );
}
