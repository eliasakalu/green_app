import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from './AppText';
import { useTheme } from '../theme';

/** Page title with the page's own icon before it, in the theme colour. */
export default function PageTitle({ title, icon: Icon, style }) {
  const theme = useTheme();

  return (
    <View style={[styles.row, style]}>
      {Icon && <Icon color={theme.accent} size={26} strokeWidth={2.4} />}
      <Text style={[styles.title, { color: theme.text }]} numberOfLines={1} accessibilityRole="header">
        {title}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  title: { flex: 1, fontSize: 26, fontWeight: 'bold' },
});
