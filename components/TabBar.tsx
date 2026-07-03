import React from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text } from './Text';
import { Tap } from './Tap';
import { Icon, IconName } from './Icon';
import { colors } from '../theme/colors';

const ICONS: Record<string, IconName> = {
  home: 'home',
  projects: 'folder',
  tasks: 'tasks',
  calendar: 'calendar',
  plugins: 'grid',
};

const LABELS: Record<string, string> = {
  home: 'Home',
  projects: 'Projects',
  tasks: 'Tasks',
  calendar: 'Calendar',
  plugins: 'Plugins',
};

/** Minimal structural type for the tab-bar props we use (expo-router / react-navigation). */
interface TabBarLikeProps {
  state: { index: number; routes: { key: string; name: string }[] };
  navigation: {
    emit: (e: { type: 'tabPress'; target: string; canPreventDefault: true }) => { defaultPrevented: boolean };
    navigate: (name: string) => void;
  };
}

/** Custom bottom tab bar matching the design (indigo active, translucent surface). */
export function TabBar({ state, navigation }: TabBarLikeProps) {
  const insets = useSafeAreaInsets();
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'flex-start',
        paddingTop: 12,
        paddingHorizontal: 8,
        paddingBottom: Math.max(insets.bottom, 10),
        backgroundColor: 'rgba(255,255,255,0.96)',
        borderTopWidth: 1,
        borderTopColor: colors.border,
      }}
    >
      {state.routes.map((route, index) => {
        const focused = state.index === index;
        const color = focused ? colors.primary : colors.textDisabled;
        const onPress = () => {
          const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
          if (!focused && !event.defaultPrevented) navigation.navigate(route.name);
        };
        return (
          <Tap key={route.key} onPress={onPress} scale={0.9} style={{ flex: 1, alignItems: 'center', gap: 5 }}>
            <Icon name={ICONS[route.name] ?? 'grid'} size={23} color={color} strokeWidth={1.9} />
            <Text weight={600} size={10.5} color={color}>
              {LABELS[route.name] ?? route.name}
            </Text>
          </Tap>
        );
      })}
    </View>
  );
}
