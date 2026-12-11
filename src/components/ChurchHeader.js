import React from 'react';
import { ImageBackground, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, useTheme } from '../theme';

const church = require('../../assets/church.jpg');

/** The church photo, darkened with navy and faded into the page below it. */
export default function ChurchHeader({ style, children }) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  return (
    <ImageBackground
      source={church}
      style={[styles.photo, { paddingTop: insets.top + 16 }, style]}
      imageStyle={styles.image}
    >
      <LinearGradient
        colors={[`${colors.brand}99`, `${colors.brand}33`, `${colors.brand}BF`, theme.background]}
        locations={[0, 0.4, 0.82, 1]}
        style={StyleSheet.absoluteFill}
      />
      {children}
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  photo: { width: '100%', overflow: 'hidden' },
  image: { resizeMode: 'cover' },
});
