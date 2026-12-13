import React from 'react';
import { Alert, FlatList, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Text } from '../components/AppText';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import EmptyState from '../components/EmptyState';
import IconButton from '../components/IconButton';
import ScreenBackground from '../components/ScreenBackground';
import SongRow from '../components/SongRow';
import { ArrowLeft, ListMusic, Trash2 } from '../components/icons';
import { getSong } from '../data/catalog';
import { useBottomSpace } from '../hooks/useBottomSpace';
import { usePlayerStore } from '../store/usePlayerStore';
import { colors, useTheme } from '../theme';

export default function QueueScreen({ navigation }) {
  const theme = useTheme();
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const bottomSpace = useBottomSpace({ overTabs: false });
  const queue = usePlayerStore((s) => s.queue);
  const index = usePlayerStore((s) => s.index);
  const { jumpTo, removeFromQueue, clearUpcoming } = usePlayerStore.getState();
  const hasUpcoming = index < queue.length - 1;

  const confirmClear = () =>
    Alert.alert(t('clear_queue'), t('clear_queue_confirm'), [
      { text: t('cancel'), style: 'cancel' },
      { text: t('clear_all'), style: 'destructive', onPress: clearUpcoming },
    ]);

  return (
    <View style={[styles.screen, { backgroundColor: theme.background, paddingTop: insets.top }]}>
      <ScreenBackground />
      <View style={styles.header}>
        <IconButton icon={ArrowLeft} label={t('back')} color={theme.text} onPress={() => navigation.goBack()} style={styles.side} />
        <Text style={[styles.headerTitle, { color: theme.text }]} numberOfLines={1}>{t('queue')}</Text>
        <TouchableOpacity style={styles.side} onPress={confirmClear} disabled={!hasUpcoming} hitSlop={10}>
          {hasUpcoming && <Text style={styles.clear}>{t('clear_all')}</Text>}
        </TouchableOpacity>
      </View>

      <FlatList
        data={queue}
        keyExtractor={String}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: bottomSpace, flexGrow: 1 }}
        initialNumToRender={Math.max(12, index + 8)}
        renderItem={({ item: id, index: position }) => {
          const isCurrent = position === index;
          return (
            <>
              {isCurrent && <Label text={t('now_playing')} />}
              {position === index + 1 && <Label text={t('up_next')} />}
              <View style={position < index && styles.played}>
                <SongRow
                  song={getSong(id)}
                  number={position + 1}
                  onPress={() => jumpTo(position)}
                  right={
                    isCurrent ? undefined : (
                      <IconButton
                        icon={Trash2}
                        size={20}
                        color={theme.subText}
                        label={t('remove_from_queue')}
                        style={styles.remove}
                        onPress={() => removeFromQueue(id)}
                      />
                    )
                  }
                />
              </View>
            </>
          );
        }}
        ListEmptyComponent={<EmptyState icon={ListMusic} title={t('empty_queue')} text={t('next_hymn_add')} />}
      />
    </View>
  );
}

function Label({ text }) {
  const theme = useTheme();
  return <Text style={[styles.label, { color: theme.subText }]}>{text}</Text>;
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 8 },
  headerTitle: { flex: 1, fontSize: 20, fontWeight: 'bold', textAlign: 'center' },
  side: { width: 72, alignItems: 'flex-start' },
  clear: { fontSize: 14, fontWeight: '700', color: colors.danger, alignSelf: 'flex-end' },
  label: { fontSize: 12, fontWeight: '700', letterSpacing: 0.6, marginTop: 16, marginBottom: 4 },
  played: { opacity: 0.5 },
  remove: { marginRight: -12 },
});
