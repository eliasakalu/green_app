import React from 'react';
import { FlatList, StyleSheet, View, useWindowDimensions } from 'react-native';
import { Text } from '../components/AppText';
import { LinearGradient } from 'expo-linear-gradient';
import { useTranslation } from 'react-i18next';
import EmptyState from '../components/EmptyState';
import ScreenBackground from '../components/ScreenBackground';
import GradientHeader from '../components/GradientHeader';
import PressableScale from '../components/PressableScale';
import Photo from '../components/Photo';
import { Music } from '../components/icons';
import { getCategory } from '../data/catalog';
import { useBottomSpace } from '../hooks/useBottomSpace';
import { colors, useTheme } from '../theme';

const GAP = 16;

export default function CategoryScreen({ navigation, route }) {
  const theme = useTheme();
  const { t } = useTranslation();
  const bottomSpace = useBottomSpace();
  const { width } = useWindowDimensions();
  const category = getCategory(route.params.categoryId);

  const columns = width >= 600 ? 3 : 2;
  const cardWidth = (width - GAP * (columns + 1)) / columns;
  const subcategories = category?.subcategories ?? [];

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <ScreenBackground />
      <GradientHeader
        title={category?.name ?? ''}
        subtitle={`${subcategories.length} ${t('collections')} · ${category?.songCount ?? 0} ${t('songs')}`}
        color={category?.color ?? colors.primary}
        image={category?.image}
      />
      <FlatList
        key={columns}
        data={subcategories}
        numColumns={columns}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: GAP, gap: GAP, paddingBottom: bottomSpace }}
        columnWrapperStyle={{ gap: GAP }}
        ListEmptyComponent={<EmptyState title={t('no_collections')} />}
        renderItem={({ item }) => (
          <PressableScale
            style={[styles.card, { width: cardWidth, borderColor: `${theme.highlight}66` }]}
            onPress={() => navigation.navigate('SongList', { subcategoryId: item.id })}
          >
            <Photo source={item.image} style={styles.fill}>
              <LinearGradient
                colors={['rgba(0,0,0,0.05)', 'rgba(0,0,0,0.25)', 'rgba(10,37,92,0.92)']}
                locations={[0, 0.45, 1]}
                style={styles.gradient}
              >
                <View style={styles.badge} accessibilityLabel={`${item.songs.length} ${t('songs')}`}>
                  <Music color="#fff" size={11} />
                  <Text style={styles.badgeText}>{item.songs.length} {t('songs')}</Text>
                </View>
                <View>
                  <Text style={styles.name} numberOfLines={2}>{item.name}</Text>
                  <View style={[styles.rule, { backgroundColor: theme.highlightOnPhoto }]} />
                </View>
              </LinearGradient>
            </Photo>
          </PressableScale>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  fill: { width: '100%', height: '100%' },
  card: { aspectRatio: 1, borderRadius: 20, overflow: 'hidden', borderWidth: 1 },
  gradient: { flex: 1, padding: 14, justifyContent: 'space-between' },
  badge: { alignSelf: 'flex-end', flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: 'rgba(0,0,0,0.45)', borderRadius: 12, paddingHorizontal: 9, paddingVertical: 4 },
  badgeText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  name: { fontSize: 18, fontWeight: 'bold', color: '#fff', textShadowColor: 'rgba(0,0,0,0.6)', textShadowRadius: 4 },
  rule: { width: 28, height: 2.5, borderRadius: 2, marginVertical: 6 },
});
