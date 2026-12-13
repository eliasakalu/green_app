import React from 'react';
import { KeyboardAvoidingView, Modal, Platform, Pressable, StyleSheet, View } from 'react-native';
import { Text } from './AppText';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../theme';
import IconButton from './IconButton';
import { X } from './icons';

/** Panel that slides up from the bottom. Closes on ✕, outside tap or Back. */
export default function Sheet({ visible, title, onClose, children }) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
      statusBarTranslucent
      navigationBarTranslucent
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.fill}
      >
        <Pressable style={styles.overlay} onPress={onClose} accessibilityLabel={t('close')} />
        <View style={[styles.sheet, { backgroundColor: theme.background, paddingBottom: insets.bottom + 16 }]}>
          <View style={styles.header}>
            <Text style={[styles.title, { color: theme.text }]} numberOfLines={1}>{title}</Text>
            <IconButton icon={X} label={t('close')} color={theme.text} onPress={onClose} style={styles.close} />
          </View>
          {children}
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

/** One tappable line inside a sheet. */
export function SheetItem({ icon: Icon, label, detail, color, right, onPress }) {
  const theme = useTheme();
  return (
    <Pressable
      style={({ pressed }) => [styles.item, pressed && { opacity: 0.6 }]}
      onPress={onPress}
      accessibilityRole="button"
    >
      {Icon && <Icon color={color ?? theme.text} size={20} />}
      <View style={styles.itemText}>
        <Text style={[styles.itemLabel, { color: color ?? theme.text }]} numberOfLines={1}>{label}</Text>
        {detail ? <Text style={[styles.itemDetail, { color: theme.subText }]}>{detail}</Text> : null}
      </View>
      {right}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, justifyContent: 'flex-end' },
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.5)' },
  sheet: { borderTopLeftRadius: 20, borderTopRightRadius: 20, paddingTop: 12, paddingHorizontal: 20, maxHeight: '80%' },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  title: { flex: 1, fontSize: 18, fontWeight: 'bold' },
  close: { marginRight: -10 },
  item: { flexDirection: 'row', alignItems: 'center', minHeight: 52, gap: 14 },
  itemText: { flex: 1 },
  itemLabel: { fontSize: 16, fontWeight: '500' },
  itemDetail: { fontSize: 12, marginTop: 2 },
});
