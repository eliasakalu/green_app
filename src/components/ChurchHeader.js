import React from 'react';
import { StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, useTheme } from '../theme';
import Photo from './Photo';

const church = require('../../assets/church.jpg');

/** The church photo, darkened with navy and faded into the page below it. */
export default function ChurchHeader({ style, children }) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  return (
    <Photo source={church} style={[styles.photo, { paddingTop: insets.top + 16 }, style]}>
      <LinearGradient
        colors={[`${colors.brand}99`, `${colors.brand}33`, `${colors.brand}BF`, theme.background]}
        locations={[0, 0.4, 0.82, 1]}
        style={StyleSheet.absoluteFill}
      />
      {children}
    </Photo>
  );
}

const styles = StyleSheet.create({
  photo: { width: '100%' },
});
