import React from 'react';
import { Image, Linking, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Folder, Heart, Languages, Moon, Music, Sun } from '../components/icons';
import { allSongs, categories } from '../data/catalog';
import { useBottomSpace } from '../hooks/useBottomSpace';
import { useSettingsStore } from '../store/useSettingsStore';
import { colors, useTheme } from '../theme';
import appConfig from '../../app.json';

const logo = require('../../assets/logo.png');

const email = (address) => Linking.openURL(`mailto:${address}`).catch(() => {});

export default function ProfileScreen() {
  const theme = useTheme();
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const bottomSpace = useBottomSpace({ inTabs: true });
  const { toggleTheme, setLanguage } = useSettingsStore.getState();
  const language = useSettingsStore((s) => s.language);

  const credits = [
    { label: t('application'), value: t('app_name') },
    { label: t('version'), value: appConfig.expo.version },
    { label: t('developed_by'), value: t('creator') },
    { label: t('contact_us'), address: t('contact_email') },
    { label: t('content_reviewed_by'), value: t('reviewer_name') },
    { label: t('fss_contact'), address: t('fss_contact_email') },
  ];

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: theme.background }}
      contentContainerStyle={{ paddingBottom: bottomSpace }}
      showsVerticalScrollIndicator={false}
    >
      {/* ── Header / Logo ── */}
      <View style={[styles.header, { backgroundColor: `${colors.primary}18`, paddingTop: insets.top + 16 }]}>
        <Image source={logo} style={styles.logo} />
        <Text style={[styles.appName,   { color: theme.text }]}>{t('app_name')}</Text>
        <Text style={[styles.appSlogan, { color: theme.subText }]}>{t('app_subtitle')}</Text>
      </View>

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
              trackColor={{ false: '#767577', true: colors.primary }}
              thumbColor="#fff"
            />
          </View>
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
                  style={[styles.activePill, language === code && { backgroundColor: `${colors.primary}22` }]}
                  accessibilityRole="button"
                  accessibilityState={{ selected: language === code }}
                >
                  <Text style={[styles.activePillText, { color: language === code ? theme.accent : theme.subText }]}>{label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
          <View style={[styles.separator, { backgroundColor: theme.border }]} />
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <Music color={theme.text} size={20} />
              <Text style={[styles.rowText, { color: theme.text }]}>{t('offline_app')}</Text>
            </View>
            <View style={[styles.activePill, { backgroundColor: `${colors.primary}22` }]}>
              <Text style={[styles.activePillText, { color: theme.accent }]}>{t('status_active')}</Text>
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
        <View style={[styles.missionCard, { backgroundColor: `${colors.primary}14`, borderColor: `${colors.primary}44` }]}>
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
  );
}

const styles = StyleSheet.create({
  header:       { alignItems: 'center', paddingBottom: 28, paddingHorizontal: 20 },
  logo:         { width: 78, height: 78, borderRadius: 14, marginBottom: 14 },
  appName:      { fontSize: 20, fontWeight: '800', textAlign: 'center', letterSpacing: 0.3 },
  appSlogan:    { fontSize: 13, marginTop: 4, textAlign: 'center' },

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
  activePillText: { fontSize: 12, fontWeight: '600' },

  creditRow:   { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', paddingVertical: 14, gap: 12 },
  creditLabel: { fontSize: 13, flex: 1 },
  creditValue: { fontSize: 13, fontWeight: '600', textAlign: 'right', flex: 2 },
  emailText:   { fontSize: 12, fontWeight: '500', textAlign: 'right', flex: 2 },
  copyright:   { fontSize: 11, textAlign: 'center', marginTop: 14, lineHeight: 18, opacity: 0.6 },
});
