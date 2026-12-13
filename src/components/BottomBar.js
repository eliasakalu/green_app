import React, { useEffect, useState } from 'react';
import { Keyboard, Platform, Pressable, StyleSheet, View } from 'react-native';
import { Text } from './AppText';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TAB_BAR_HEIGHT, useTheme } from '../theme';
import MiniPlayer from './MiniPlayer';

/**
 * The bar at the bottom of every page, as in Spotify: the mini player above the
 * tabs, over a fade, so the page shows through behind it. Only the full player
 * and its queue cover it.
 */
export default function BottomBar({ state, descriptors, navigation }) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const keyboardOpen = useKeyboardOpen();

  // On Android the keyboard would push the bar up over the search results.
  if (keyboardOpen && Platform.OS === 'android') return null;

  return (
    <View style={styles.bar}>
      {/* Fades the page out above the tabs; the tab row itself is solid. */}
      <LinearGradient
        colors={[`${theme.background}00`, `${theme.background}D9`, theme.background]}
        locations={[0, 0.55, 1]}
        style={[styles.fade, { bottom: TAB_BAR_HEIGHT + insets.bottom }]}
      />
      <MiniPlayer onOpen={() => navigation.navigate('Player')} />
      <View
        style={[styles.tabs, { backgroundColor: theme.background, paddingBottom: insets.bottom }]}
        accessibilityRole="tablist"
      >
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const focused = state.index === index;
          const color = focused ? theme.accent : theme.subText;
          const onPress = () => {
            const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
            // Pressing the open tab again goes back to its first page (handled by its stack).
            if (!focused && !event.defaultPrevented) navigation.navigate(route.name, route.params);
          };
          return (
            <Pressable
              key={route.key}
              onPress={onPress}
              onLongPress={() => navigation.emit({ type: 'tabLongPress', target: route.key })}
              accessibilityRole="tab"
              accessibilityState={{ selected: focused }}
              accessibilityLabel={options.title}
              style={({ pressed }) => [styles.tab, pressed && styles.pressed]}
            >
              {options.tabBarIcon({ focused, color, size: 24 })}
              <Text style={[styles.label, { color }, focused && styles.labelActive]} numberOfLines={1}>
                {options.title}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

function useKeyboardOpen() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const shown = Keyboard.addListener('keyboardDidShow', () => setOpen(true));
    const hidden = Keyboard.addListener('keyboardDidHide', () => setOpen(false));
    return () => {
      shown.remove();
      hidden.remove();
    };
  }, []);
  return open;
}

const styles = StyleSheet.create({
  bar: { position: 'absolute', left: 0, right: 0, bottom: 0, paddingTop: 18 },
  fade: { position: 'absolute', top: 0, left: 0, right: 0, pointerEvents: 'none' },
  tabs: { flexDirection: 'row' },
  tab: { flex: 1, height: TAB_BAR_HEIGHT, alignItems: 'center', justifyContent: 'center', gap: 4 },
  pressed: { opacity: 0.6 },
  label: { fontSize: 10.5, fontWeight: '500' },
  labelActive: { fontWeight: '700' },
});
