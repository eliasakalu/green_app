import React from 'react';
import { Image, Linking, ScrollView, StyleSheet, Switch, TouchableOpacity, View } from 'react-native';
import { Text } from '../components/AppText';
import { useTranslation } from 'react-i18next';
import ScreenBackground from '../components/ScreenBackground';
import ChurchHeader from '../components/ChurchHeader';
import { Folder, Heart, Languages, Moon, Music, Palette, Sun, Tag } from '../components/icons';
import { allSongs, categories } from '../data/catalog';
import { useBottomSpace } from '../hooks/useBottomSpace';
import { useSettingsStore } from '../store/useSettingsStore';
import { colors, THEMES, useTheme } from '../theme';
import { LinearGradient } from 'expo-linear-gradient';
import appConfig from '../../app.json';

const logo = require('../../assets/logo.png');

const email = (address) => Linking.openURL(`mailto:${address}`).catch(() => {});

export default function ProfileScreen() {
  const theme = useTheme();
  const { t } = useTranslation();
  const bottomSpace = useBottomSpace();
  const { toggleTheme, setLanguage, setLightStyle } = useSettingsStore.getState();
  const lightStyle = useSettingsStore((s) => s.lightStyle);
  const language = useSettingsStore((s) => s.language);
  const isAmharic = language === 'am';

  const credits = [
    { label: t('application'), value: t('app_name') },
    { label: t('version'), value: appConfig.expo.version },
    { label: t('developed_by'), value: t('creator') },
    { label: t('contact_us'), address: t('contact_email') },
    { label: t('content_reviewed_by'), value: t('reviewer_name') },
    { label: t('fss_contact'), address: t('fss_contact_email') },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <ScreenBackground />
      <ScrollView
      style={{ flex: 1 }}
      contentContainerStyle={{ paddingBottom: bottomSpace }}
      showsVerticalScrollIndicator={false}
    >
      {/* ── Header / Logo ── */}
      <ChurchHeader style={styles.header}>
        <Image source={logo} style={[styles.logo, { borderColor: `${theme.highlightOnPhoto}aa` }]} />
        <Text style={styles.appName}>{t('app_name')}</Text>
        <Text style={styles.appSlogan}>{t('app_subtitle')}</Text>
      </ChurchHeader>

      {/* ── Stats ── */}
      <View style={styles.statsContainer}>
        <View style={[styles.statCard, { backgroundColor: theme.card }]}>
          <Music color={theme.accent} size={22} />
          <Text style={[styles.statNumber, { color: theme.text }]}>{allSongs.length}</Text>
          <Text style={[styles.statLabel, { color: theme.subText }]}>{t('songs')}</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: theme.card }]}>
          <Folder color={theme.accent} size={22} />
          <Text style={[styles.statNumber, { color: theme.text }]}>{categories.length}</Text>
          <Text style={[styles.statLabel, { color: theme.subText }]}>{t('categories')}</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: theme.card }]}>
          <Heart color={theme.accent} size={22} />
          <Text style={[styles.statNumber, { color: theme.text }]}>100%</Text>
          <Text style={[styles.statLabel, { color: theme.subText }]}>{t('offline')}</Text>
        </View>
      </View>

      {/* ── Settings ── */}
      <View style={styles.section}>
        <Text style={[styles.sectionLabel, { color: theme.subText }]}>{t('settings')}</Text>
        <View style={[styles.card, { backgroundColor: theme.card }]}>
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              {theme.isDark ? <Moon color={theme.text} size={20} /> : <Sun color={theme.text} size={20} />}
              <Text style={[styles.rowText, { color: theme.text }]}>{t('dark_mode')}</Text>
            </View>
            <Switch
              value={theme.isDark}
              onValueChange={toggleTheme}
              trackColor={{ false: '#767577', true: theme.accent }}
              thumbColor="#fff"
            />
          </View>
          <>
              <View style={[styles.separator, { backgroundColor: theme.border }]} />
              <View style={styles.row}>
                <View style={styles.rowLeft}>
                  <Palette color={theme.text} size={20} />
                  <Text style={[styles.rowText, { color: theme.text }]}>{t('light_style')}</Text>
                </View>
                <View style={styles.languages}>
                  {Object.entries(THEMES).map(([name, look]) => {
                    const selected = lightStyle === name;
                    return (
                      <TouchableOpacity
                        key={name}
                        onPress={() => setLightStyle(name)}
                        style={[styles.swatchButton, { borderColor: selected ? theme.accent : theme.border, backgroundColor: selected ? `${theme.accent}1A` : 'transparent' }]}
                        accessibilityRole="button"
                        accessibilityLabel={t(`style_${name}`)}
                        accessibilityState={{ selected }}
                      >
                        <LinearGradient colors={look.swatch} style={styles.swatch} />
                        <Text style={[styles.swatchText, isAmharic && styles.amharicText, { color: selected ? theme.accent : theme.text }]}>
                          {t(`style_${name}`)}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            </>
          <View style={[styles.separator, { backgroundColor: theme.border }]} />
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <Languages color={theme.text} size={20} />
              <Text style={[styles.rowText, { color: theme.text }]}>{t('language')}</Text>
            </View>
            <View style={styles.languages}>
              {[['en', 'English'], ['am', 'አማርኛ']].map(([code, label]) => (
                <TouchableOpacity
                  key={code}
                  onPress={() => setLanguage(code)}
                  style={[styles.activePill, language === code && { backgroundColor: `${theme.accent}22` }]}
                  accessibilityRole="button"
                  accessibilityState={{ selected: language === code }}
                >
                  <Text style={[styles.activePillText, code === 'am' && styles.amharicText, { color: language === code ? theme.accent : theme.text }]}>{label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
          <View style={[styles.separator, { backgroundColor: theme.border }]} />
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <Tag color={theme.text} size={20} />
              <Text style={[styles.rowText, { color: theme.text }]}>{t('app_type')}</Text>
            </View>
            <View style={[styles.activePill, { backgroundColor: `${theme.accent}22` }]}>
              <Text style={[styles.activePillText, isAmharic && styles.amharicText, { color: theme.accent }]}>{t('app_free')}</Text>
            </View>
          </View>
          <View style={[styles.separator, { backgroundColor: theme.border }]} />
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <Folder color={theme.text} size={20} />
              <Text style={[styles.rowText, { color: theme.text }]}>{t('total_hyms')}</Text>
            </View>
            <Text style={[styles.rowValue, { color: theme.subText }]}>{allSongs.length} {t('songs')}</Text>
          </View>
        </View>
      </View>

      {/* ── About / Credits ── */}
      <View style={styles.section}>
        <Text style={[styles.sectionLabel, { color: theme.subText }]}>{t('about_section')}</Text>

        {/* ── Mission / Jubilee card — sits at the TOP of About ── */}
        <View style={[styles.missionCard, { backgroundColor: `${theme.accent}14`, borderColor: `${theme.accent}44` }]}>
          {/* Gold jubilee badge */}
          <View style={[styles.jubileeBadge, { backgroundColor: colors.gold }]}>
            <Text style={styles.jubileeBadgeText}>🎉 {t('jubilee_badge')}</Text>
          </View>

          {/* Mission text */}
          <Text style={[styles.missionText, { color: theme.text }]}>
            {t('mission_statement')}
          </Text>
        </View>

        {/* App info card */}
        <View style={[styles.card, { backgroundColor: theme.card, marginTop: 14 }]}>
          {credits.map(({ label, value, address }, index) => (
            <View key={label}>
              {index > 0 && <View style={[styles.separator, { backgroundColor: theme.border }]} />}
              <View style={styles.creditRow}>
                <Text style={[styles.creditLabel, { color: theme.subText }]}>{label}</Text>
                {address ? (
                  <Text
                    style={[styles.emailText, { color: theme.accent }]}
                    accessibilityRole="link"
                    onPress={() => email(address)}
                  >
                    {address}
                  </Text>
                ) : (
                  <Text style={[styles.creditValue, { color: theme.text }]}>{value}</Text>
                )}
              </View>
            </View>
          ))}
        </View>

        {/* Copyright footer */}
        <Text style={[styles.copyright, { color: theme.subText }]}>
          © {new Date().getFullYear()} {t('app_name')}. {t('all_rights')}
        </Text>
      </View>

    </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header:       { alignItems: 'center', paddingBottom: 60, paddingHorizontal: 20 },
  logo:         { width: 84, height: 84, borderRadius: 16, marginBottom: 14, borderWidth: 1.5 },
  appName:      { fontSize: 20, fontWeight: '800', textAlign: 'center', letterSpacing: 0.3, color: '#fff', textShadowColor: 'rgba(0,0,0,0.5)', textShadowRadius: 4 },
  appSlogan:    { fontSize: 13, marginTop: 4, textAlign: 'center', color: '#ffffffd9' },

  statsContainer: {
    flexDirection: 'row', justifyContent: 'space-around',
    paddingHorizontal: 20, marginTop: 14, marginBottom: 24, gap: 10,
  },
  statCard:   { flex: 1, alignItems: 'center', padding: 14, borderRadius: 14, gap: 4 },
  statNumber: { fontSize: 22, fontWeight: 'bold', marginTop: 6 },
  statLabel:  { fontSize: 11 },

  section:      { paddingHorizontal: 20, marginBottom: 20 },
  sectionLabel: {
    fontSize: 11, fontWeight: '700', letterSpacing: 1,
    textTransform: 'uppercase', marginBottom: 8, marginLeft: 4,
  },
  card: { borderRadius: 14, paddingHorizontal: 16, overflow: 'hidden' },

  // ── Mission card ──────────────────────────────────────────
  missionCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 18,
    alignItems: 'center',
    marginBottom: 0,
  },
  jubileeBadge: {
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 5,
    marginBottom: 14,
  },
  jubileeBadgeText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  missionText: {
    fontSize: 13,
    lineHeight: 22,
    textAlign: 'center',
    fontWeight: '500',
  },
  // ─────────────────────────────────────────────────────────

  row:          { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 16 },
  rowLeft:      { flexDirection: 'row', alignItems: 'center', gap: 12 },
  rowText:      { fontSize: 15, fontWeight: '500' },
  rowValue:     { fontSize: 14 },
  separator:    { height: StyleSheet.hairlineWidth },

  activePill:     { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  languages:      { flexDirection: 'row', gap: 4 },
  swatchButton:   { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 8, paddingVertical: 5, borderRadius: 20, borderWidth: 1.5, borderColor: 'transparent' },
  swatch:         { width: 18, height: 18, borderRadius: 9, borderWidth: StyleSheet.hairlineWidth, borderColor: '#0003' },
  swatchText:     { fontSize: 12.5, fontWeight: '700' },
  // Ethiopic letters need a little more size to stay sharp in small pills.
  amharicText:    { fontSize: 14, fontWeight: '700' },
  activePillText: { fontSize: 12, fontWeight: '700' },

  creditRow:   { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', paddingVertical: 14, gap: 12 },
  creditLabel: { fontSize: 13, flex: 1 },
  creditValue: { fontSize: 13, fontWeight: '700', textAlign: 'right', flex: 2 },
  emailText:   { fontSize: 12, fontWeight: '500', textAlign: 'right', flex: 2 },
  copyright:   { fontSize: 11, textAlign: 'center', marginTop: 14, lineHeight: 18, opacity: 0.6 },
});
