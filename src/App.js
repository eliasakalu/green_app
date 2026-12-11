import './i18n';

import React, { useCallback, useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import * as SystemUI from 'expo-system-ui';
import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
  createNavigationContainerRef,
} from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';

import { useLibraryStore } from './store/useLibraryStore';
import { usePlayerStore } from './store/usePlayerStore';
import { useSettingsStore } from './store/useSettingsStore';
import { TAB_BAR_HEIGHT, useTheme } from './theme';

import ErrorBoundary from './components/ErrorBoundary';
import MiniPlayer from './components/MiniPlayer';
import PlaylistModal from './components/PlaylistModal';
import SongMenu from './components/SongMenu';
import Toast from './components/Toast';
import { Home, Library, Search, User } from './components/icons';

import CategoryScreen from './screens/CategoryScreen';
import HomeScreen from './screens/HomeScreen';
import LibraryScreen from './screens/LibraryScreen';
import LikedSongsScreen from './screens/LikedSongsScreen';
import LyricsScreen from './screens/LyricsScreen';
import PlayerScreen from './screens/PlayerScreen';
import PlaylistScreen from './screens/PlaylistScreen';
import ProfileScreen from './screens/ProfileScreen';
import QueueScreen from './screens/QueueScreen';
import SearchScreen from './screens/SearchScreen';
import SongListScreen from './screens/SongListScreen';

SplashScreen.preventAutoHideAsync().catch(() => {});

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
const navigationRef = createNavigationContainerRef();

const TABS = [
  { name: 'Home', component: HomeScreen, icon: Home, label: 'navig.home' },
  { name: 'Search', component: SearchScreen, icon: Search, label: 'navig.search' },
  { name: 'Library', component: LibraryScreen, icon: Library, label: 'navig.library' },
  { name: 'Profile', component: ProfileScreen, icon: User, label: 'navig.profile' },
];
const TAB_NAMES = TABS.map((tab) => tab.name);
const PHOTO_SCREENS = ['Home', 'Profile', 'Category', 'SongList', 'Playlist', 'LikedSongs', 'Lyrics'];

function Tabs() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarHideOnKeyboard: true,
        tabBarActiveTintColor: theme.accent,
        tabBarInactiveTintColor: theme.subText,
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
        tabBarStyle: {
          backgroundColor: theme.card,
          borderTopWidth: 0,
          elevation: 0,
          height: TAB_BAR_HEIGHT + insets.bottom,
          paddingTop: 8,
          paddingBottom: insets.bottom + 4,
        },
      }}
    >
      {TABS.map(({ name, component, icon: Icon, label }) => (
        <Tab.Screen
          key={name}
          name={name}
          component={component}
          options={{
            title: t(label),
            tabBarIcon: ({ color, size }) => <Icon color={color} size={size} />,
          }}
        />
      ))}
    </Tab.Navigator>
  );
}

function Root() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [routeName, setRouteName] = useState('Home');

  const onNavigate = useCallback(() => {
    setRouteName(navigationRef.getCurrentRoute()?.name ?? 'Home');
  }, []);

  useEffect(() => {
    // Keeps the window behind the app the same colour, so rotating or opening the
    // keyboard never flashes white in dark mode.
    SystemUI.setBackgroundColorAsync(theme.background).catch(() => {});
  }, [theme.background]);

  const base = theme.isDark ? DarkTheme : DefaultTheme;
  const navigationTheme = {
    ...base,
    colors: { ...base.colors, background: theme.background, card: theme.card, text: theme.text },
  };
  const tabBarSpace = TAB_NAMES.includes(routeName) ? TAB_BAR_HEIGHT : 0;

  return (
    <View style={[styles.fill, { backgroundColor: theme.background }]}>
      {/* These screens start with a dark photo header. */}
      <StatusBar style={theme.isDark || PHOTO_SCREENS.includes(routeName) ? 'light' : 'dark'} />
      <NavigationContainer
        ref={navigationRef}
        theme={navigationTheme}
        onReady={() => {
          onNavigate();
          SplashScreen.hideAsync().catch(() => {});
        }}
        onStateChange={onNavigate}
      >
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Main" component={Tabs} />
          <Stack.Screen name="Category" component={CategoryScreen} />
          <Stack.Screen name="SongList" component={SongListScreen} />
          <Stack.Screen name="Playlist" component={PlaylistScreen} />
          <Stack.Screen name="LikedSongs" component={LikedSongsScreen} />
          <Stack.Screen name="Lyrics" component={LyricsScreen} />
          <Stack.Screen
            name="Player"
            component={PlayerScreen}
            options={{ animation: 'slide_from_bottom', gestureDirection: 'vertical' }}
          />
          <Stack.Screen name="Queue" component={QueueScreen} options={{ animation: 'slide_from_bottom' }} />
        </Stack.Navigator>
      </NavigationContainer>

      {routeName !== 'Player' && (
        <MiniPlayer
          bottom={insets.bottom + tabBarSpace + 8}
          onOpen={() => navigationRef.navigate('Player')}
        />
      )}
      <SongMenu />
      <PlaylistModal />
      <Toast />
    </View>
  );
}

/** True once everything saved on the phone has been read. */
function useStoresReady() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const hydrated = (store) =>
      new Promise((resolve) => {
        if (store.persist.hasHydrated()) resolve();
        else store.persist.onFinishHydration(resolve);
      });
    const load = Promise.all([useSettingsStore, useLibraryStore, usePlayerStore].map(hydrated))
      .then(() => useLibraryStore.getState().importLegacyData());
    // Never keep people on the splash screen because of unreadable storage.
    const timeout = new Promise((resolve) => setTimeout(resolve, 3000));
    Promise.race([load, timeout])
      .catch((error) => console.warn('Saved data could not be read', error))
      .finally(() => setReady(true));
  }, []);

  return ready;
}

export default function App() {
  const ready = useStoresReady();
  if (!ready) return null; // the splash screen is still showing

  return (
    <ErrorBoundary>
      <SafeAreaProvider>
        <Root />
      </SafeAreaProvider>
    </ErrorBoundary>
  );
}

const styles = StyleSheet.create({ fill: { flex: 1 } });
