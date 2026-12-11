// Sheets and messages that can be opened from any screen.
import { create } from 'zustand';

export const useUiStore = create((set) => ({
  menu: null, // { songId, playlistId? }
  playlistPickerSongId: null,
  toast: null, // { text, key }

  openMenu: (songId, playlistId = null) => set({ menu: { songId, playlistId } }),
  closeMenu: () => set({ menu: null }),
  openPlaylistPicker: (songId) => set({ menu: null, playlistPickerSongId: songId }),
  closePlaylistPicker: () => set({ playlistPickerSongId: null }),
  showToast: (text) => set({ toast: { text, key: Date.now() } }),
  hideToast: () => set({ toast: null }),
}));
