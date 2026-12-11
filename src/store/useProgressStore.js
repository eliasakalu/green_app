// Playback position. Kept apart from the player store because it changes twice a
// second: only the progress bar and the lyrics should re-render that often.
import { create } from 'zustand';

export const useProgressStore = create(() => ({ position: 0, duration: 0 })); // seconds
