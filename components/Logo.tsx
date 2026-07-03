import React from 'react';
import { View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Text } from './Text';
import { gradients, colors } from '../theme/colors';

/** FlowSpace wordmark: gradient rounded-square with an inset white square + name. */
export function Logo({ size = 30, fontSize = 17, showName = true }: { size?: number; fontSize?: number; showName?: boolean }) {
  const inner = Math.round(size * 0.37);
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: size >= 38 ? 10 : 9 }}>
      <LinearGradient
        colors={gradients.primary}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ width: size, height: size, borderRadius: size * 0.3, alignItems: 'center', justifyContent: 'center' }}
      >
        <View style={{ width: inner, height: inner, borderRadius: inner * 0.3, backgroundColor: '#fff' }} />
      </LinearGradient>
      {showName ? (
        <Text weight={800} size={fontSize} color={colors.textPrimary} ls={-0.3}>
          FlowSpace
        </Text>
      ) : null}
    </View>
  );
}
