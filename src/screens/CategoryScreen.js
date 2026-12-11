import React from 'react';
import { FlatList, ImageBackground, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTranslation } from 'react-i18next';
import EmptyState from '../components/EmptyState';
import GradientHeader from '../components/GradientHeader';
import PressableScale from '../components/PressableScale';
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
      <GradientHeader
        title={category?.name ?? ''}
        subtitle={`${subcategories.length} ${t('collections')} · ${category?.songCount ?? 0} ${t('songs')}`}
        color={category?.color ?? colors.primary}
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
            style={[styles.card, { width: cardWidth }]}
            onPress={() => navigation.navigate('SongList', { subcategoryId: item.id })}
          >
            <ImageBackground source={item.image} style={styles.fill} resizeMode="cover" resizeMethod="resize">
              <LinearGradient colors={['transparent', 'rgba(0,0,0,0.85)']} style={styles.gradient}>
                <Text style={styles.name} numberOfLines={2}>{item.name}</Text>
                <Text style={styles.count}>{item.songs.length} {t('songs')}</Text>
              </LinearGradient>
            </ImageBackground>
          </PressableScale>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  fill: { width: '100%', height: '100%' },
  card: { height: 140, borderRadius: 15, overflow: 'hidden' },
  gradient: { flex: 1, padding: 12, justifyContent: 'flex-end' },
  name: { fontSize: 15, fontWeight: 'bold', color: '#fff' },
  count: { fontSize: 11, color: '#fff', opacity: 0.85, marginTop: 4 },
});
