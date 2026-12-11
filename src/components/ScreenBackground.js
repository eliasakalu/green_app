import React from 'react';
import { Image, StyleSheet, View, useWindowDimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../theme';

const emblem = require('../../assets/emblem.png');

/**
 * Page background: a soft two-tone wash with the school's emblem watermarked
 * on the right, half outside the screen. Content scrolls over it.
 */
export default function ScreenBackground() {
  const theme = useTheme();
  const { width, height } = useWindowDimensions();
  const size = Math.min(width, 520) * 0.9;

  return (
    <View style={[StyleSheet.absoluteFill, { pointerEvents: 'none' }]}>
      <LinearGradient
        colors={[theme.background, theme.backgroundEnd]}
        locations={[0.25, 1]}
        style={StyleSheet.absoluteFill}
      />
      <Image
        source={emblem}
        resizeMode="contain"
        style={{
          position: 'absolute',
          width: size,
          height: size * 1.3,
          right: -size * 0.3,
          top: height * 0.38,
          opacity: theme.emblemOpacity,
          tintColor: theme.highlight,
        }}
      />
    </View>
  );
}
