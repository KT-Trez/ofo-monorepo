import { useMemo } from 'react';
import { useWindowDimensions } from 'react-native';
import { useUnistyles } from 'react-native-unistyles';
import { PLAYLIST_CARD_MIN_WIDTH } from '../constants.ts';

/** Fits as many columns as the minimum card width allows; the cards share the remaining space. */
export const usePlaylistGrid = () => {
  const { theme } = useUnistyles();
  const { width: windowWidth } = useWindowDimensions();

  return useMemo(() => {
    const gap = theme.space.md;
    const width = windowWidth - 2 * theme.space.screenInset;
    const columns = Math.max(1, Math.floor((width + gap) / (PLAYLIST_CARD_MIN_WIDTH + gap)));
    const cardWidth = (width - gap * (columns - 1)) / columns;

    return { cardWidth, columns };
  }, [theme.space.md, theme.space.screenInset, windowWidth]);
};
