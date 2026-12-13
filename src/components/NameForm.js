import React, { useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Text, TextInput } from './AppText';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../theme';

/** Text box with Cancel / Save, for naming a playlist. */
export default function NameForm({ initialName = '', submitLabel, onSubmit, onCancel }) {
  const theme = useTheme();
  const { t } = useTranslation();
  const [name, setName] = useState(initialName);
  const clean = name.trim();
  const submit = () => clean && onSubmit(clean);

  return (
    <View style={styles.form}>
      <TextInput
        style={[styles.input, { backgroundColor: theme.card, color: theme.text, borderColor: theme.border }]}
        placeholder={t('playlist_name')}
        placeholderTextColor={theme.subText}
        value={name}
        onChangeText={setName}
        onSubmitEditing={submit}
        maxLength={60}
        returnKeyType="done"
        autoFocus
      />
      <View style={styles.buttons}>
        <TouchableOpacity style={[styles.button, styles.cancel, { borderColor: theme.border }]} onPress={onCancel}>
          <Text style={[styles.buttonText, { color: theme.text }]}>{t('cancel')}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: theme.accent, opacity: clean ? 1 : 0.5 }]}
          onPress={submit}
          disabled={!clean}
        >
          <Text style={[styles.buttonText, { color: theme.onAccent }]}>{submitLabel}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  form: { marginTop: 8 },
  input: { borderWidth: 1, borderRadius: 8, padding: 12, fontSize: 16, marginBottom: 15 },
  buttons: { flexDirection: 'row', gap: 10 },
  button: { flex: 1, padding: 12, borderRadius: 8, alignItems: 'center' },
  cancel: { borderWidth: 1 },
  buttonText: { fontSize: 16, fontWeight: '700' },
});
