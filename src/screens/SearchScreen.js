import React, { useCallback, useDeferredValue, useMemo, useState } from 'react';
import { FlatList, Keyboard, ScrollView, StyleSheet, View } from 'react-native';
import { Text, TextInput } from '../components/AppText';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import EmptyState from '../components/EmptyState';
import IconButton from '../components/IconButton';
import PressableScale from '../components/PressableScale';
import PageTitle from '../components/PageTitle';
import ScreenBackground from '../components/ScreenBackground';
import SongRow from '../components/SongRow';
import { Search, X } from '../components/icons';
import { allSongs, genres, getSongsByGenre, searchSongs } from '../data/catalog';
import { useBottomSpace } from '../hooks/useBottomSpace';
import { useHymnPlayer } from '../hooks/useHymnPlayer';
import { useTheme } from '../theme';

export default function SearchScreen() {
  const theme = useTheme();
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const bottomSpace = useBottomSpace();
  const play = useHymnPlayer();
  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState(null);
  const deferredQuery = useDeferredValue(query); // typing stays smooth while results catch up

  const results = useMemo(
    () => (genre ? getSongsByGenre(genre) : searchSongs(deferredQuery)),
    [genre, deferredQuery]
  );
  const playSong = useCallback(
    (song) => {
      Keyboard.dismiss();
      play(results, song);
    },
    [play, results]
  );
  const clear = () => {
    setQuery('');
    setGenre(null);
  };
  const shownText = genre ?? query;
  const isSearching = shownText.trim().length > 0;

  return (
    <View style={[styles.screen, { backgroundColor: theme.background, paddingTop: insets.top + 16 }]}>
      <ScreenBackground />
      <PageTitle title={t('search')} icon={Search} style={styles.title} />

      <View style={[styles.searchBox, { backgroundColor: theme.input }]}>
        <Search color={theme.subText} size={20} />
        <TextInput
          style={[styles.input, { color: theme.text }]}
          placeholder={t('search_placeholder')}
          placeholderTextColor={theme.subText}
          value={shownText}
          onChangeText={(text) => {
            setGenre(null);
            setQuery(text);
          }}
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="search"
        />
        {shownText.length > 0 && (
          <IconButton icon={X} size={20} color={theme.subText} label={t('close')} onPress={clear} style={styles.clear} />
        )}
      </View>

      {isSearching ? (
        <FlatList
          data={results}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => <SongRow song={item} onPress={playSong} />}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          initialNumToRender={12}
          contentContainerStyle={{ paddingBottom: bottomSpace }}
          ListHeaderComponent={
            results.length > 0 ? (
              <Text style={[styles.resultCount, { color: theme.subText }]}>
                {t('results_count', { n: results.length })}
              </Text>
            ) : null
          }
          ListEmptyComponent={<EmptyState icon={Search} title={`${t('no_result')} “${shownText}”`} />}
        />
      ) : (
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingBottom: bottomSpace }}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>{t('browse_by_genre')}</Text>
          <View style={styles.grid}>
            {genres.map((name) => (
              <PressableScale
                key={name}
                style={[styles.genreCard, { backgroundColor: `${theme.highlight}24`, borderColor: `${theme.highlight}55`, borderWidth: 1 }]}
                onPress={() => setGenre(name)}
              >
                <Text style={[styles.genreText, { color: theme.text }]} textBreakStrategy="simple">
                  {/* No-break spaces keep "ግእዝ 1" on one line; Samsung phones hid the wrapped part. */}
                  {name.replace(/ /g, '\u00A0')}
                </Text>
                <Text style={[styles.genreCount, { color: theme.subText }]}>
                  {getSongsByGenre(name).length} {t('songs')}
                </Text>
              </PressableScale>
            ))}
          </View>
          <Text style={[styles.total, { color: theme.subText }]}>
            {allSongs.length} {t('songs')} {t('available')}
          </Text>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, paddingHorizontal: 20 },
  title: { marginBottom: 16 },
  searchBox: { flexDirection: 'row', paddingHorizontal: 14, height: 50, borderRadius: 12, alignItems: 'center', marginBottom: 14 },
  input: { flex: 1, marginLeft: 10, fontWeight: '500', fontSize: 16, height: '100%' },
  clear: { marginRight: -10 },
  resultCount: { fontSize: 13, marginBottom: 6 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginTop: 10, marginBottom: 15 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  genreCard: { width: '48%', paddingVertical: 20, paddingHorizontal: 10, borderRadius: 12, marginBottom: 12, alignItems: 'center' },
  // 'bold', not '600': Android measures Amharic in semi-bold too narrow and hides the end of the name.
  genreText: { fontSize: 16, fontWeight: 'bold', textAlign: 'center', lineHeight: 24, alignSelf: 'stretch' },
  genreCount: { fontSize: 11, marginTop: 4 },
  total: { fontSize: 14, marginTop: 14, textAlign: 'center' },
});
