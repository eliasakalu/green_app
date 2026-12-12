import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { usePlayerStore } from '../store/usePlayerStore';
import { MINI_PLAYER_HEIGHT, TAB_BAR_HEIGHT } from '../theme';

/**
 * Padding for the end of a page so the bottom bar (tabs and mini player) never
 * covers the last row. Pages shown over the tabs, like the queue, pass
 * { overTabs: false }.
 */
export function useBottomSpace({ overTabs = true } = {}) {
  const insets = useSafeAreaInsets();
  const isOpen = usePlayerStore((state) => state.isOpen && state.queue.length > 0);
  if (!overTabs) return insets.bottom + 24;
  return insets.bottom + TAB_BAR_HEIGHT + (isOpen ? MINI_PLAYER_HEIGHT + 4 : 0) + 34;
}
