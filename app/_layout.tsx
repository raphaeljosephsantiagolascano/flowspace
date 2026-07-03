import React, { useEffect } from 'react';
import { View } from 'react-native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as SplashScreen from 'expo-splash-screen';
import { useFonts } from 'expo-font';
import { manropeFontMap } from '../theme/fonts';
import { colors } from '../theme/colors';
import { AppProvider } from '../data/store';
import { BottomSheetHost } from '../components/BottomSheetHost';

SplashScreen.preventAutoHideAsync().catch(() => {});

export default function RootLayout() {
  const [loaded] = useFonts(manropeFontMap);

  useEffect(() => {
    if (loaded) SplashScreen.hideAsync().catch(() => {});
  }, [loaded]);

  if (!loaded) {
    return <View style={{ flex: 1, backgroundColor: colors.canvas }} />;
  }

  return (
    <SafeAreaProvider>
      <AppProvider>
        <StatusBar style="dark" />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: colors.canvas },
            animation: 'slide_from_right',
          }}
        >
          <Stack.Screen name="index" options={{ animation: 'fade' }} />
          <Stack.Screen name="login" options={{ animation: 'fade' }} />
          <Stack.Screen name="register" />
          <Stack.Screen name="(tabs)" options={{ animation: 'fade' }} />
          <Stack.Screen name="project/[id]" />
          <Stack.Screen name="task/[id]" />
          <Stack.Screen name="meeting/[id]" />
          <Stack.Screen name="plugin/[id]" />
          <Stack.Screen name="notes" />
          <Stack.Screen name="files" />
          <Stack.Screen name="collaborators" />
          <Stack.Screen name="settings" />
          <Stack.Screen name="profile" />
        </Stack>
        <BottomSheetHost />
      </AppProvider>
    </SafeAreaProvider>
  );
}
