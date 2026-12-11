import React from 'react';
import { Image, StyleSheet, View, useWindowDimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, useTheme } from '../theme';

const emblem = require('../../assets/emblem.png');

/**
 * Behind the player: the hymn's own picture, blurred, washed with the theme
 * colour so the lyrics stay easy to read, and the school emblem watermark.
 */
export default function PlayerBackground({ cover }) {
  const theme = useTheme();
  const { width, height } = useWindowDimensions();
  const size = Math.min(width, 520) * 0.95;
  // Lighter wash at the top shows the picture; nearly solid at the bottom for the controls.
  const wash = theme.isDark ? ['99', 'C7', 'F0'] : ['80', 'BF', 'EB'];

  return (
    <View style={[StyleSheet.absoluteFill, { pointerEvents: 'none', backgroundColor: theme.background }]}>
      {/* Bigger than the screen, so the blurred edges stay out of sight. */}
      <Image
        source={cover}
        style={{ position: 'absolute', top: -60, left: -60, width: width + 120, height: height + 120 }}
        blurRadius={28} resizeMode="cover" resizeMethod="resize" />
      {/* Tint the picture with the chosen colour, so a gold cover cannot turn the Sky theme golden. */}
      <View style={[StyleSheet.absoluteFill, { backgroundColor: theme.highlight, opacity: theme.isDark ? 0.35 : 0.5 }]} />
      <LinearGradient
        colors={[`${colors.brand}${theme.isDark ? '8C' : '59'}`, `${colors.brand}00`]}
        locations={[0, 0.45]}
        style={StyleSheet.absoluteFill}
      />
      <LinearGradient
        colors={wash.map((alpha) => `${theme.background}${alpha}`)}
        locations={[0, 0.45, 1]}
        style={StyleSheet.absoluteFill}
      />
      <Image
        source={emblem}
        resizeMode="contain"
        style={{
          position: 'absolute',
          width: size,
          height: size * 1.3,
          left: (width - size) / 2,
          top: height * 0.3,
          opacity: theme.emblemOpacity * 0.8,
          tintColor: theme.highlight,
        }}
      />
    </View>
  );
}
