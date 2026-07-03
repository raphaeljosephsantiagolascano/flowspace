import React from 'react';
import { ActivityIndicator, View, ViewStyle, StyleProp } from 'react-native';
import { Text } from './Text';
import { Tap } from './Tap';
import { colors } from '../theme/colors';
import { shadows } from '../theme/shadows';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost';

export function Button({
  label,
  onPress,
  variant = 'primary',
  loading,
  disabled,
  height = 54,
  radius = 16,
  fontSize = 16,
  fullWidth = true,
  color,
  style,
  left,
}: {
  label: string;
  onPress?: () => void;
  variant?: Variant;
  loading?: boolean;
  disabled?: boolean;
  height?: number;
  radius?: number;
  fontSize?: number;
  fullWidth?: boolean;
  /** override text color */
  color?: string;
  style?: StyleProp<ViewStyle>;
  left?: React.ReactNode;
}) {
  const palettes: Record<Variant, { bg: string; fg: string; border?: string; shadow?: boolean }> = {
    primary: { bg: colors.primary, fg: '#fff', shadow: true },
    secondary: { bg: colors.surface, fg: colors.textBody, border: colors.borderStrong },
    outline: { bg: 'transparent', fg: colors.textSecondary, border: colors.borderStrong },
    ghost: { bg: 'transparent', fg: colors.primary },
  };
  const p = palettes[variant];
  const fg = color ?? p.fg;

  return (
    <Tap
      onPress={disabled || loading ? undefined : onPress}
      style={[
        {
          height,
          borderRadius: radius,
          backgroundColor: p.bg,
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'row',
          gap: 10,
          ...(p.border ? { borderWidth: 1, borderColor: p.border } : null),
          ...(p.shadow && !disabled ? shadows.primary : null),
          ...(fullWidth ? { width: '100%' } : null),
          ...(disabled ? { opacity: 0.55 } : null),
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={fg} size="small" />
      ) : (
        <>
          {left}
          <Text weight={700} size={fontSize} color={fg}>
            {label}
          </Text>
        </>
      )}
    </Tap>
  );
}

/** Google multi-color dot used on the "Continue with Google" button */
export function GoogleDot({ size = 19 }: { size?: number }) {
  const q = size / 2;
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, overflow: 'hidden', flexDirection: 'row', flexWrap: 'wrap' }}>
      <View style={{ width: q, height: q, backgroundColor: '#EA4335' }} />
      <View style={{ width: q, height: q, backgroundColor: '#4285F4' }} />
      <View style={{ width: q, height: q, backgroundColor: '#FBBC05' }} />
      <View style={{ width: q, height: q, backgroundColor: '#34A853' }} />
    </View>
  );
}
