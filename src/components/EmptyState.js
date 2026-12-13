import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from './AppText';
import { useTheme } from '../theme';

export default function EmptyState({ icon: Icon, title, text }) {
  const theme = useTheme();
  return (
    <View style={styles.box}>
      {Icon && <Icon color={theme.subText} size={64} />}
      <Text style={[styles.title, { color: theme.text }]}>{title}</Text>
      {text ? <Text style={[styles.text, { color: theme.subText }]}>{text}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flex: 1, minHeight: 240, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 40 },
  title: { fontSize: 19, fontWeight: 'bold', marginTop: 18, textAlign: 'center' },
  text: { fontSize: 14, marginTop: 8, textAlign: 'center', lineHeight: 20 },
});
