jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);

// A stand-in for the native audio player that tests can drive.
jest.mock('expo-audio', () => {
  const listeners = [];
  const player = {
    replace: jest.fn(),
    play: jest.fn(),
    pause: jest.fn(),
    seekTo: jest.fn(() => Promise.resolve()),
    setActiveForLockScreen: jest.fn(),
    addListener: (event, listener) => listeners.push(listener),
  };
  return {
    createAudioPlayer: jest.fn(() => player),
    setAudioModeAsync: jest.fn(() => Promise.resolve()),
    mockPlayer: player,
    mockStatus: (status) =>
      listeners.forEach((listener) => listener({ isLoaded: true, playing: true, ...status })),
  };
});
