import React from 'react';
import { Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Icon } from './Icon';
import { gradients } from '../theme/colors';
import { shadows } from '../theme/shadows';

/** Floating action button — bottom-right, opens the quick-add sheet. */
export function FAB({ onPress, bottom = 24 }: { onPress: () => void; bottom?: number }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        position: 'absolute',
        right: 20,
        bottom,
        transform: [{ scale: pressed ? 0.94 : 1 }],
        ...shadows.fab,
        borderRadius: 19,
      })}
    >
      <LinearGradient
        colors={gradients.primary}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ width: 56, height: 56, borderRadius: 19, alignItems: 'center', justifyContent: 'center' }}
      >
        <Icon name="plus" size={26} color="#fff" strokeWidth={2.6} />
      </LinearGradient>
    </Pressable>
  );
}
