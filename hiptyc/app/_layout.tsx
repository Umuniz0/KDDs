import { DarkTheme, ThemeProvider, Theme } from '@react-navigation/native';
import { useFonts, Poppins_400Regular, Poppins_600SemiBold } from '@expo-google-fonts/poppins';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { Colors } from '@/constants/Colors';
import { FavoritesProvider } from '@/context/FavoritesContext';
import { AppSettingsProvider } from '@/context/AppSettingsContext';

export default function RootLayout() {
  const [loaded] = useFonts({ Poppins_400Regular, Poppins_600SemiBold });

  if (!loaded) {
    return null;
  }

  const NeonDarkTheme: Theme = {
    ...DarkTheme,
    colors: {
      ...DarkTheme.colors,
      primary: Colors.dark.primary,
      background: Colors.dark.background,
      card: Colors.dark.surface,
      text: Colors.dark.text,
      border: Colors.dark.surface,
      notification: Colors.dark.secondary,
    },
  };

  return (
    <ThemeProvider value={NeonDarkTheme}>
      <AppSettingsProvider>
        <FavoritesProvider>
          <Stack>
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="video/[id]" options={{ title: 'Video' }} />
            <Stack.Screen name="+not-found" />
          </Stack>
          <StatusBar style="light" />
        </FavoritesProvider>
      </AppSettingsProvider>
    </ThemeProvider>
  );
}
