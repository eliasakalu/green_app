import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Text } from './AppText';
import i18n from '../i18n';
import { colors } from '../theme';

/** Shows a friendly screen instead of a blank one if something crashes. */
export default class ErrorBoundary extends React.Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error, info) {
    console.error('Unexpected error', error, info.componentStack);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <View style={styles.screen}>
        <Text style={styles.title}>{i18n.t('error_title')}</Text>
        <Text style={styles.body}>{i18n.t('error_body')}</Text>
        <TouchableOpacity style={styles.button} onPress={() => this.setState({ failed: false })}>
          <Text style={styles.buttonText}>{i18n.t('try_again')}</Text>
        </TouchableOpacity>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.brand, justifyContent: 'center', alignItems: 'center', padding: 32 },
  title: { color: '#fff', fontSize: 20, fontWeight: 'bold', textAlign: 'center' },
  body: { color: '#d5def0', fontSize: 14, textAlign: 'center', marginTop: 10, lineHeight: 21 },
  button: { marginTop: 24, backgroundColor: colors.primary, paddingHorizontal: 28, paddingVertical: 12, borderRadius: 25 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
