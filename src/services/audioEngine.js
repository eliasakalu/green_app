// Thin wrapper around the one and only expo-audio player.
// It knows how to play a file; what to play next is decided in usePlayerStore.
import { createAudioPlayer, setAudioModeAsync } from 'expo-audio';

let player = null;
let onStatus = null;

export function setStatusListener(listener) {
  onStatus = listener;
}

function getPlayer() {
  if (!player) {
    setAudioModeAsync({
      playsInSilentMode: true,
      shouldPlayInBackground: true,
      interruptionMode: 'doNotMix', // required for the lock-screen controls
    }).catch((error) => console.warn('Audio mode could not be set', error));
    player = createAudioPlayer(null, { updateInterval: 500 });
    player.addListener('playbackStatusUpdate', (status) => onStatus?.(status));
  }
  return player;
}

export function load(source, { title, artist, album, position = 0 }) {
  const p = getPlayer();
  p.replace(source);
  if (position > 0) p.seekTo(position).catch(() => {});
  p.play();
  // Shows the notification / lock-screen controls and, on Android, keeps the app
  // alive while playing in the background.
  p.setActiveForLockScreen(
    true,
    { title, artist, albumTitle: album },
    { showSeekForward: true, showSeekBackward: true }
  );
}

export const play = () => player?.play();
export const pause = () => player?.pause();

export function seek(seconds) {
  player?.seekTo(seconds).catch(() => {});
}

/** Stops and removes the notification. */
export function stop() {
  if (!player) return;
  player.pause();
  player.setActiveForLockScreen(false);
}
