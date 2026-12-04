import { useEffect, useState } from 'react';
import { Keyboard, useWindowDimensions } from 'react-native';

export const useKeyboardInset = () => {
  const [keyboardTop, setKeyboardTop] = useState<number | null>(null);
  const { height: windowHeight } = useWindowDimensions();

  useEffect(() => {
    const hideSubscription = Keyboard.addListener('keyboardDidHide', () => setKeyboardTop(null));
    const showSubscription = Keyboard.addListener('keyboardDidShow', event => {
      setKeyboardTop(event.endCoordinates.screenY);
    });

    return () => {
      hideSubscription.remove();
      showSubscription.remove();
    };
  }, []);

  return keyboardTop === null ? 0 : Math.max(0, windowHeight - keyboardTop);
};
