import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../theme';
import IconButton from './IconButton';
import { ArrowLeft } from './icons';

/** Coloured header with a back button, shared by the list screens. */
export default function GradientHeader({ title, subtitle, color, actions, children }) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const { t } = useTranslation();

  return (
    <LinearGradient
      colors={[color, `${color}dd`, theme.background]}
      locations={[0, 0.7, 1]}
      style={[styles.header, { paddingTop: insets.top + 8 }]}
    >
      <View style={styles.bar}>
        <IconButton icon={ArrowLeft} label={t('back')} color="#fff" onPress={() => navigation.goBack()} />
        <View style={styles.actions}>{actions}</View>
      </View>
      {children}
      <Text style={styles.title} numberOfLines={2}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </LinearGradient>
  );
}

const shadow = { textShadowColor: 'rgba(0,0,0,0.45)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 4 };

const styles = StyleSheet.create({
  header: { paddingHorizontal: 12, paddingBottom: 40 },
  bar: { flexDirection: 'row', justifyContent: 'space-between' },
  actions: { flexDirection: 'row' },
  title: { fontSize: 28, fontWeight: 'bold', color: '#fff', textAlign: 'center', paddingHorizontal: 20, ...shadow },
  subtitle: { fontSize: 14, color: '#fff', textAlign: 'center', marginTop: 5, ...shadow },
});
