import React, { useEffect, useMemo, useState } from 'react';
import { AppState, FlatList, Image, ImageBackground, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTranslation } from 'react-i18next';
import ScreenBackground from '../components/ScreenBackground';
import ChurchHeader from '../components/ChurchHeader';
import PressableScale from '../components/PressableScale';
import SongRow from '../components/SongRow';
import { ChevronRight, Play } from '../components/icons';
import { allSongs, categories, getCategory, getSongs, isPlayable } from '../data/catalog';
import { useArtistName } from '../hooks/useArtistName';
import { useBottomSpace } from '../hooks/useBottomSpace';
import { useHymnPlayer } from '../hooks/useHymnPlayer';
import { useLibraryStore } from '../store/useLibraryStore';
import { useSettingsStore } from '../store/useSettingsStore';
import { useTheme } from '../theme';
import { dayNumber, formatEthiopian, toEthiopian, upcomingFeast } from '../utils/ethiopianCalendar';
import { seededRandom, shuffle } from '../utils/random';

const logo = require('../../assets/logo.png');

const POPULAR_COUNT = 10;
const RECOMMENDED_COUNT = 6;

/** Current time, refreshed whenever the app comes back to the front. */
function useNow() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') setNow(new Date());
    });
    return () => subscription.remove();
  }, []);
  return now;
}

/** Hymns chosen for the day: the same all day long, different tomorrow. */
function pickForDay(day, feast) {
  const shuffled = shuffle(allSongs.filter(isPlayable), seededRandom(day));
  const featured =
    (feast && shuffled.find((song) => song.categoryId === feast.categoryId)) ?? shuffled[0];
  return { featured, others: shuffled.filter((song) => song !== featured) };
}

function greetingKey(hour) {
  if (hour >= 5 && hour < 12) return 'good_morning';
  if (hour >= 12 && hour < 18) return 'good_afternoon';
  return 'good_evening';
}

export default function HomeScreen({ navigation }) {
  const theme = useTheme();
  const bottomSpace = useBottomSpace();
  const { t } = useTranslation();
  const language = useSettingsStore((s) => s.language);
  const artistName = useArtistName();
  const play = useHymnPlayer();
  const now = useNow();
  const day = dayNumber(now);

  const recentIds = useLibraryStore((s) => s.recentIds);
  const playCounts = useLibraryStore((s) => s.playCounts);

  const feast = useMemo(() => upcomingFeast(now), [now]);
  const { featured, others } = useMemo(() => pickForDay(day, feast), [day, feast]);

  const recent = useMemo(() => getSongs(recentIds).slice(0, 10), [recentIds]);
  const popular = useMemo(() => {
    // The hymns played most on this phone, topped up with today's picks.
    const ids = Object.keys(playCounts)
      .filter((id) => playCounts[id] > 1)
      .sort((a, b) => playCounts[b] - playCounts[a])
      .map(Number);
    return [...new Set([...getSongs(ids), ...others])].slice(0, POPULAR_COUNT);
  }, [playCounts, others]);
  const recommended = useMemo(
    () => others.slice(POPULAR_COUNT, POPULAR_COUNT + RECOMMENDED_COUNT),
    [others]
  );

  const feastCategory = feast && getCategory(feast.categoryId);
  const feastWhen =
    feast &&
    (feast.daysLeft === 0
      ? t('feast_today')
      : feast.daysLeft === 1
        ? t('feast_tomorrow')
        : t('feast_in_days', { n: feast.daysLeft }));

  const openCategory = (category) => navigation.navigate('Category', { categoryId: category.id });

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <ScreenBackground />
      <ScrollView
      style={{ flex: 1 }}
      contentContainerStyle={{ paddingBottom: bottomSpace }}
      showsVerticalScrollIndicator={false}
    >
      {/* ── Header ── */}
      <ChurchHeader style={styles.topHeader}>
        <View style={styles.headerRow}>
          <View style={styles.headerLeft}>
            <Text style={styles.headerTitle}>{t(greetingKey(now.getHours()))}</Text>
            <Text style={[styles.date, { color: theme.highlightOnPhoto }]}>
              {formatEthiopian(toEthiopian(now), language)}
            </Text>
            <LanguageSwitch />
          </View>
          <Image source={logo} style={[styles.logo, { borderColor: `${theme.highlightOnPhoto}aa` }]} />
        </View>
        <Text style={styles.appNameSub}>{t('app_subtitle')}</Text>
      </ChurchHeader>

      {/* ── Featured banner ── */}
      <PressableScale style={styles.banner} onPress={() => play([featured, ...others.slice(0, 20)], featured)}>
        <ImageBackground source={featured.cover} style={styles.bannerImage} imageStyle={styles.bannerRadius}>
          <LinearGradient colors={['transparent', 'rgba(0,0,0,0.85)']} style={styles.bannerGradient}>
            <View style={styles.bannerText}>
              <Text style={[styles.featuredLabel, { color: theme.highlightOnPhoto }]}>{t(feast ? 'feast_hymn' : 'todays_hymn')}</Text>
              <Text style={styles.bannerTitle} numberOfLines={2}>{featured.title}</Text>
              <Text style={styles.bannerArtist} numberOfLines={1}>{artistName(featured)}</Text>
            </View>
            <View style={[styles.bannerPlay, { backgroundColor: theme.highlightOnPhoto }]}>
              <Play color="#16130D" fill="#16130D" size={22} />
            </View>
          </LinearGradient>
        </ImageBackground>
      </PressableScale>

      {/* ── Upcoming feast ── */}
      {feastCategory && (
        <TouchableOpacity
          style={[styles.feast, { backgroundColor: `${theme.highlight}22`, borderColor: `${theme.highlight}88` }]}
          onPress={() => openCategory(feastCategory)}
          accessibilityRole="button"
        >
          <View style={styles.feastText}>
            <Text style={[styles.feastTitle, { color: theme.text }]} numberOfLines={1}>{feastCategory.name}</Text>
            <Text style={[styles.feastWhen, { color: theme.subText }]}>
              {feastWhen} · {formatEthiopian(feast.date, language)}
            </Text>
          </View>
          <ChevronRight color={theme.highlight} size={20} />
        </TouchableOpacity>
      )}

      {/* ── Categories ── */}
      <SectionTitle text={t('browse_category')} />
      <FlatList
        horizontal
        data={categories}
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.horizontalList}
        renderItem={({ item }) => (
          <PressableScale style={styles.categoryCard} onPress={() => openCategory(item)}>
            <ImageBackground source={item.image} style={styles.fill} resizeMethod="resize">
              <LinearGradient colors={['transparent', 'rgba(0,0,0,0.8)']} style={styles.categoryGradient}>
                <Text style={styles.categoryName} numberOfLines={2}>{item.name}</Text>
                <Text style={styles.categoryCount}>{item.songCount} {t('songs')}</Text>
              </LinearGradient>
            </ImageBackground>
          </PressableScale>
        )}
      />

      {recent.length > 0 && (
        <>
          <SectionTitle text={t('recently_played')} />
          <SongCarousel songs={recent} onPress={(song) => play(recent, song)} />
        </>
      )}

      <SectionTitle text={t('popularsongs')} />
      <SongCarousel songs={popular} onPress={(song) => play(popular, song)} />

      <SectionTitle text={t('recommededforyou')} />
      <View style={styles.rows}>
        {recommended.map((song) => (
          <SongRow key={song.id} song={song} border={false} onPress={(pressed) => play(recommended, pressed)} />
        ))}
      </View>
    </ScrollView>
    </View>
  );
}

function LanguageSwitch() {
  const theme = useTheme();
  const language = useSettingsStore((s) => s.language);
  const setLanguage = useSettingsStore((s) => s.setLanguage);
  return (
    <View style={styles.langRow}>
      {[['en', 'EN'], ['am', 'አማ']].map(([code, label]) => (
        <TouchableOpacity
          key={code}
          onPress={() => setLanguage(code)}
          style={[styles.langBtn, language === code && styles.langActive]}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityState={{ selected: language === code }}
        >
          <Text style={[styles.langText, { color: language === code ? theme.highlightOnPhoto : '#ffffffbb' }]}>{label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

function SectionTitle({ text }) {
  const theme = useTheme();
  return (
    <View style={styles.sectionRow}>
      <View style={[styles.sectionMark, { backgroundColor: theme.highlight }]} />
      <Text style={[styles.sectionTitle, { color: theme.text }]}>{text}</Text>
    </View>
  );
}

function SongCarousel({ songs, onPress }) {
  const theme = useTheme();
  const artistName = useArtistName();
  return (
    <FlatList
      horizontal
      data={songs}
      showsHorizontalScrollIndicator={false}
      keyExtractor={(item) => String(item.id)}
      contentContainerStyle={styles.horizontalList}
      renderItem={({ item }) => (
        <PressableScale style={styles.albumCard} onPress={() => onPress(item)}>
          <Image source={item.cover} style={styles.albumCover} resizeMethod="resize" />
          <Text style={[styles.albumTitle, { color: theme.text }]} numberOfLines={1}>{item.title}</Text>
          <Text style={[styles.albumArtist, { color: theme.subText }]} numberOfLines={1}>{artistName(item)}</Text>
        </PressableScale>
      )}
    />
  );
}

const photoText = { textShadowColor: 'rgba(0,0,0,0.5)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 4 };

const styles = StyleSheet.create({
  fill: { width: '100%', height: '100%' },
  topHeader: { paddingHorizontal: 20, paddingBottom: 70 },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headerLeft: { flex: 1, marginRight: 14 },
  headerTitle: { fontSize: 26, fontWeight: 'bold', color: '#fff', ...photoText },
  date: { fontSize: 14, marginTop: 2, fontWeight: '600', ...photoText },
  langRow: { flexDirection: 'row', marginTop: 8, gap: 8 },
  langBtn: { paddingHorizontal: 12, paddingVertical: 4, borderRadius: 8 },
  langText: { fontSize: 13, fontWeight: 'bold' },
  langActive: { backgroundColor: 'rgba(255,255,255,0.18)' },
  logo: { width: 60, height: 60, borderRadius: 12, borderWidth: 1.5 },
  appNameSub: { fontSize: 12, marginTop: 10, letterSpacing: 0.3, color: '#ffffffd9', ...photoText },
  banner: { marginHorizontal: 20, marginBottom: 12 },
  bannerImage: { width: '100%', height: 220, overflow: 'hidden', borderRadius: 15, justifyContent: 'flex-end' },
  bannerRadius: { borderRadius: 15 },
  bannerGradient: { height: '70%', padding: 20, flexDirection: 'row', alignItems: 'flex-end', borderBottomLeftRadius: 15, borderBottomRightRadius: 15 },
  bannerText: { flex: 1, marginRight: 12 },
  bannerPlay: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center', paddingLeft: 3 },
  featuredLabel: { textShadowColor: '#000', textShadowRadius: 6, textShadowOffset: { width: 0, height: 1 }, fontWeight: 'bold', fontSize: 12, letterSpacing: 1 },
  bannerTitle: { color: '#fff', fontSize: 26, fontWeight: 'bold' },
  bannerArtist: { color: '#ccc', fontSize: 14 },
  feast: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 20, borderWidth: 1, borderRadius: 14, paddingVertical: 12, paddingHorizontal: 16 },
  feastText: { flex: 1 },
  feastTitle: { fontSize: 15, fontWeight: 'bold' },
  feastWhen: { fontSize: 12, marginTop: 2 },
  sectionRow: { flexDirection: 'row', alignItems: 'center', marginLeft: 20, marginTop: 24, marginBottom: 14 },
  sectionMark: { width: 4, height: 20, borderRadius: 2, marginRight: 10 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold' },
  horizontalList: { paddingHorizontal: 20, gap: 12 },
  categoryCard: { width: 130, height: 130, borderRadius: 14, overflow: 'hidden' },
  categoryGradient: { flex: 1, padding: 10, justifyContent: 'flex-end' },
  categoryName: { fontSize: 13, fontWeight: 'bold', color: '#fff' },
  categoryCount: { fontSize: 10, color: '#fff', opacity: 0.85, marginTop: 2 },
  albumCard: { width: 130 },
  albumCover: { width: 130, height: 130, borderRadius: 10 },
  albumTitle: { fontWeight: 'bold', marginTop: 8, fontSize: 13 },
  albumArtist: { fontSize: 11, marginTop: 2 },
  rows: { paddingHorizontal: 20 },
});
