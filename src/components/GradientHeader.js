import React from 'react';
import { ImageBackground, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { colors, useTheme } from '../theme';
import IconButton from './IconButton';
import { ArrowLeft } from './icons';

const church = require('../../assets/church.jpg');

/**
 * Header of the list screens: a picture (the category's, or the church) tinted
 * with the category colour and faded into the page.
 */
export default function GradientHeader({ title, subtitle, color, image = church, actions, children }) {
  const theme = useTheme();
  const tint = color ?? theme.accent;
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const { t } = useTranslation();

  return (
    <ImageBackground
      source={image}
      style={[styles.header, { paddingTop: insets.top + 8 }]}
      imageStyle={styles.image}
      resizeMethod="resize"
    >
      <LinearGradient
        colors={[`${colors.brand}B3`, `${tint}66`, `${colors.brand}D9`, theme.background]}
        locations={[0, 0.35, 0.8, 1]}
        style={StyleSheet.absoluteFill}
      />
      <View style={[styles.bar, { top: insets.top + 8 }]}>
        <IconButton icon={ArrowLeft} label={t('back')} color="#fff" onPress={() => navigation.goBack()} />
        <View style={styles.actions}>{actions}</View>
      </View>
      {children}
      <Text style={styles.title} numberOfLines={2}>{title}</Text>
      <View style={[styles.rule, { backgroundColor: theme.highlightOnPhoto }]} />
      <Text style={styles.subtitle}>{subtitle}</Text>
    </ImageBackground>
  );
}

const shadow = { textShadowColor: 'rgba(0,0,0,0.6)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 6 };

const styles = StyleSheet.create({
  header: { width: '100%', overflow: 'hidden', paddingHorizontal: 12, paddingBottom: 44, minHeight: 250, justifyContent: 'flex-end' },
  image: { resizeMode: 'cover' },
  bar: { position: 'absolute', left: 12, right: 12, flexDirection: 'row', justifyContent: 'space-between' },
  actions: { flexDirection: 'row' },
  title: { fontSize: 30, fontWeight: 'bold', color: '#fff', textAlign: 'center', paddingHorizontal: 20, ...shadow },
  rule: { width: 44, height: 3, borderRadius: 2, alignSelf: 'center', marginVertical: 10 },
  subtitle: { fontSize: 14, color: '#ffffffe6', textAlign: 'center', fontWeight: '500', ...shadow },
});
