import React from 'react';
import { View } from 'react-native';
import { Tabs } from 'expo-router/js-tabs';
import { usePathname } from 'expo-router';
import { TabBar } from '../../components/TabBar';
import { FAB } from '../../components/FAB';
import { useApp } from '../../data/store';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

/** Tabs where the FAB should appear (Home, Projects, Tasks, Calendar). */
const FAB_TABS = ['/home', '/projects', '/tasks', '/calendar', '/', '/(tabs)', '/(tabs)/home'];

export default function TabsLayout() {
  const { openSheet } = useApp();
  const insets = useSafeAreaInsets();
  const pathname = usePathname();
  const showFab = !pathname.includes('plugins');

  return (
    <View style={{ flex: 1 }}>
      <Tabs tabBar={(props) => <TabBar {...props} />} screenOptions={{ headerShown: false }}>
        <Tabs.Screen name="home" />
        <Tabs.Screen name="projects" />
        <Tabs.Screen name="tasks" />
        <Tabs.Screen name="calendar" />
        <Tabs.Screen name="plugins" />
      </Tabs>
      {showFab ? <FAB onPress={() => openSheet('quickAdd')} bottom={insets.bottom + 74} /> : null}
    </View>
  );
}
