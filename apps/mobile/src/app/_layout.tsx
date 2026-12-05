import { QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import { preventAutoHideAsync } from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { ThemeName } from '@ofo/ui/theme/types';
import { NavigationThemeProvider } from '../components/navigation-theme-provider/navigation-theme-provider.tsx';
import { Toaster } from '../components/toaster/toaster.tsx';
import { useAppLoader } from '../hooks/use-app-loader.ts';
import { queryClient } from '../query-client/query-client.ts';

void preventAutoHideAsync();

export default () => {
  const isAppLoaded = useAppLoader();
  const { rt } = useUnistyles();

  if (!isAppLoaded) {
    return null;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <GestureHandlerRootView style={styles.root}>
        <NavigationThemeProvider>
          <StatusBar style={rt.themeName === ThemeName.Dark ? 'light' : 'dark'} />

          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="(tabs)" />
            <Stack.Screen
              name="player"
              options={{ animation: 'slide_from_bottom', presentation: 'fullScreenModal' }}
            />
            <Stack.Screen
              name="playlist/[id]/add-tracks"
              options={{ animation: 'slide_from_bottom', presentation: 'fullScreenModal' }}
            />
          </Stack>

          <Toaster />
        </NavigationThemeProvider>
      </GestureHandlerRootView>
    </QueryClientProvider>
  );
};

const styles = StyleSheet.create(theme => ({
  root: {
    backgroundColor: theme.colors.bg,
    flex: 1,
  },
}));
