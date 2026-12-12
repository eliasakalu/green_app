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
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';

import { useLibraryStore } from './store/useLibraryStore';
import { usePlayerStore } from './store/usePlayerStore';
import { useSettingsStore } from './store/useSettingsStore';
import { useTheme } from './theme';

import ErrorBoundary from './components/ErrorBoundary';
import BottomBar from './components/BottomBar';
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
const PHOTO_SCREENS = ['Home', 'Profile', 'Category', 'SongList', 'Playlist', 'LikedSongs', 'Lyrics'];

// Each tab keeps its own history, as in Spotify, so the tabs and the mini player
// stay on every page. Pressing the open tab again goes back to its first page.
const tabStacks = Object.fromEntries(
  TABS.map(({ name, component }) => [
    name,
    function TabStack() {
      return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name={name} component={component} />
          <Stack.Screen name="Category" component={CategoryScreen} />
          <Stack.Screen name="SongList" component={SongListScreen} />
          <Stack.Screen name="Playlist" component={PlaylistScreen} />
          <Stack.Screen name="LikedSongs" component={LikedSongsScreen} />
          <Stack.Screen name="Lyrics" component={LyricsScreen} />
        </Stack.Navigator>
      );
    },
  ])
);

const renderBottomBar = (props) => <BottomBar {...props} />;

function Tabs() {
  const { t } = useTranslation();

  return (
    <Tab.Navigator tabBar={renderBottomBar} screenOptions={{ headerShown: false }}>
      {TABS.map(({ name, icon: Icon, label }) => (
        <Tab.Screen
          key={name}
          name={`${name}Tab`}
          component={tabStacks[name]}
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
          <Stack.Screen
            name="Player"
            component={PlayerScreen}
            options={{ animation: 'slide_from_bottom', gestureDirection: 'vertical' }}
          />
          <Stack.Screen name="Queue" component={QueueScreen} options={{ animation: 'slide_from_bottom' }} />
        </Stack.Navigator>
      </NavigationContainer>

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
