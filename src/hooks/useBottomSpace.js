import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { usePlayerStore } from '../store/usePlayerStore';
import { MINI_PLAYER_HEIGHT } from '../theme';

/** Padding for the end of a list so the mini player never covers the last row. */
export function useBottomSpace({ inTabs = false } = {}) {
  const insets = useSafeAreaInsets();
  const isOpen = usePlayerStore((state) => state.isOpen);
  return (inTabs ? 0 : insets.bottom) + (isOpen ? MINI_PLAYER_HEIGHT + 16 : 0) + 24;
}
