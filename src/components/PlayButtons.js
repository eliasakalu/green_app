import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from './AppText';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { useHymnPlayer } from '../hooks/useHymnPlayer';
import { isPlayable } from '../data/catalog';
import { usePlayerStore } from '../store/usePlayerStore';
import { useTheme } from '../theme';
import PressableScale from './PressableScale';
import { Play, Shuffle } from './icons';

/** "Play all" and "Shuffle" above a list of hymns. */
export default function PlayButtons({ songs, color }) {
  const theme = useTheme();
  const onColor = color ? '#fff' : theme.onAccent;
  const { t } = useTranslation();
  const play = useHymnPlayer();
  const navigation = useNavigation();

  if (!songs.some(isPlayable)) return null;

  return (
    <View style={styles.row}>
      <PressableScale
        style={[styles.button, styles.main, { backgroundColor: color ?? theme.accent }]}
        onPress={() => {
          if (usePlayerStore.getState().shuffle) usePlayerStore.getState().toggleShuffle();
          play(songs);
        }}
      >
        <Play color={onColor} size={20} fill={onColor} />
        <Text style={[styles.mainText, { color: onColor }]}>{t('play_all')}</Text>
      </PressableScale>
      <PressableScale
        style={[styles.button, { backgroundColor: theme.card }]}
        onPress={() => {
          usePlayerStore.getState().shuffleSongs(songs);
          navigation.navigate('Player');
        }}
      >
        <Shuffle color={theme.text} size={20} />
        <Text style={[styles.mainText, { color: theme.text }]}>{t('shuffle')}</Text>
      </PressableScale>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 12, marginVertical: 16 },
  button: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, paddingVertical: 14, borderRadius: 25 },
  main: { flex: 1.4 },
  mainText: { fontWeight: 'bold', fontSize: 16 },
});
