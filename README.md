# Zefinote Selam Mezmur

Offline hymn player of the Zefinote Selam Sunday School: 389 hymns with lyrics, in
Amharic and English. Everything is inside the app; it needs no internet and no account.

## Features

- Background playback with lock-screen controls (play, pause, skip 10 seconds)
- Lyrics that follow the music; tap a line to jump to it
- Queue, shuffle, repeat, sleep timer, resume where you left off
- Search by title, lyrics or Latin spelling; Amharic letters that sound alike match
  (ሰ/ሠ, ሀ/ሐ/ኀ, አ/ዐ, ጸ/ፀ)
- Favourites and playlists
- Ethiopian date, upcoming feast and hymn of the day
- Dark mode; Amharic and English

## Run it

Needs Node 20.19 or newer.

```bash
npm install
npm run android     # development build on a phone or emulator
npm run web         # quick preview in a browser
npm run check       # lint + hymn data check + tests
```

Expo Go cannot play audio in the background; use a development build.

## Add a hymn

1. Put the `.opus` file in `src/assets/music/` (`scripts/compress-audio.py` makes them).
2. Add the hymn to `src/data/seedData.js`, with a **new** id. Never reuse or change ids:
   people's favourites refer to them.
3. Run `npm run hymns:sync` (needs ffmpeg). It finds mistakes and measures the recording.

## Release

```bash
npm i -g eas-cli
eas build -p android --profile preview      # APK to test on phones
eas build -p android --profile production   # AAB for the Play Store
```

See [docs/PLAY_STORE.md](docs/PLAY_STORE.md).

## How it is built

Expo SDK 55 · React Native 0.83 · React Navigation 7 · zustand · expo-audio

```
src/
├── App.js          navigation, start-up
├── data/           seedData.js (edit this) → catalog.js (what the app reads)
├── services/       audioEngine.js: the only code that touches expo-audio
├── store/          usePlayerStore    what plays, and what is next
│                   useProgressStore  position, apart because it changes constantly
│                   useLibraryStore   favourites, playlists, history (saved)
│                   useSettingsStore  theme, language (saved)
│                   useUiStore        menus and messages
├── screens/  components/  hooks/  theme/  utils/  locals/
└── __tests__/
```

Two rules keep it reliable:

- **Only hymn ids are saved on the phone**, never asset numbers. Those change with every
  release, and a saved one would play the wrong hymn after an update.
- **Screens never touch the audio player.** They call `usePlayerStore`.
