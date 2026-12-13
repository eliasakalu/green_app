import React, { useCallback, useDeferredValue, useMemo, useState } from 'react';
import { FlatList, Image, Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Text, TextInput } from './AppText';
import Sheet from './Sheet';
import { Check, Plus, Search } from './icons';
import { allSongs, searchSongs } from '../data/catalog';
import { useLibraryStore } from '../store/useLibraryStore';
import { useTheme } from '../theme';

/** Search all hymns and add them to a playlist (or take them out) without leaving it. */
export default function AddHymnsSheet({ playlistId, visible, onClose }) {
  const theme = useTheme();
  const { t } = useTranslation();
  const { height } = useWindowDimensions();
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const songIds = useLibraryStore((s) => s.playlists.find((p) => p.id === playlistId)?.songIds);
  const inPlaylist = useMemo(() => new Set(songIds ?? []), [songIds]);
  const results = useMemo(
    () => (deferredQuery.trim() ? searchSongs(deferredQuery) : allSongs),
    [deferredQuery]
  );

  const toggle = useCallback(
    (song) => {
      const { addToPlaylist, removeFromPlaylist } = useLibraryStore.getState();
      if (inPlaylist.has(song.id)) removeFromPlaylist(playlistId, song.id);
      else addToPlaylist(playlistId, song.id);
    },
    [inPlaylist, playlistId]
  );

  const close = () => {
    setQuery('');
    onClose();
  };

  return (
    <Sheet visible={visible} title={t('add_hymns')} onClose={close}>
      <View style={[styles.searchBox, { backgroundColor: theme.input }]}>
        <Search color={theme.subText} size={18} />
        <TextInput
          style={[styles.input, { color: theme.text }]}
          placeholder={t('search_placeholder')}
          placeholderTextColor={theme.subText}
          value={query}
          onChangeText={setQuery}
          autoCorrect={false}
          autoCapitalize="none"
          returnKeyType="search"
        />
      </View>
      <FlatList
        data={results}
        style={{ height: height * 0.55 }}
        keyExtractor={(item) => String(item.id)}
        keyboardShouldPersistTaps="handled"
        initialNumToRender={12}
        renderItem={({ item }) => {
          const added = inPlaylist.has(item.id);
          return (
            <Pressable
              style={({ pressed }) => [styles.row, pressed && { opacity: 0.6 }]}
              onPress={() => toggle(item)}
              accessibilityRole="button"
              accessibilityLabel={item.title}
              accessibilityState={{ selected: added }}
            >
              <Image source={item.cover} style={styles.cover} />
              <View style={styles.text}>
                <Text style={[styles.title, { color: theme.text }]} numberOfLines={1}>{item.title}</Text>
                <Text style={[styles.detail, { color: theme.subText }]} numberOfLines={1}>
                  {item.categoryName} · {item.genre}
                </Text>
              </View>
              <View
                style={[
                  styles.toggle,
                  added ? { backgroundColor: theme.accent, borderColor: theme.accent } : { borderColor: theme.subText },
                ]}
              >
                {added ? <Check color={theme.onAccent} size={16} strokeWidth={3} /> : <Plus color={theme.subText} size={16} strokeWidth={2.5} />}
              </View>
            </Pressable>
          );
        }}
        ListEmptyComponent={
          <Text style={[styles.empty, { color: theme.subText }]}>{`${t('no_result')} “${deferredQuery}”`}</Text>
        }
      />
    </Sheet>
  );
}

const styles = StyleSheet.create({
  searchBox: { flexDirection: 'row', alignItems: 'center', height: 44, borderRadius: 10, paddingHorizontal: 12, marginBottom: 6 },
  input: { flex: 1, marginLeft: 8, fontSize: 15, height: '100%' },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, gap: 12 },
  cover: { width: 44, height: 44, borderRadius: 6 },
  text: { flex: 1 },
  title: { fontSize: 15, fontWeight: 'bold' },
  detail: { fontSize: 12, marginTop: 2 },
  toggle: { width: 28, height: 28, borderRadius: 14, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center' },
  empty: { textAlign: 'center', marginTop: 30, fontSize: 14 },
});
