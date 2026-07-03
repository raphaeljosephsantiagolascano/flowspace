import React from 'react';
import { Text as RNText, TextProps as RNTextProps, StyleSheet } from 'react-native';
import { familyForWeight, FontWeightKey } from '../theme/fonts';
import { colors } from '../theme/colors';

export interface TextProps extends RNTextProps {
  /** Manrope weight: 400 | 500 | 600 | 700 | 800 */
  weight?: number | FontWeightKey;
  size?: number;
  color?: string;
  /** line-height in px */
  lh?: number;
  /** letter-spacing in px */
  ls?: number;
  center?: boolean;
  uppercase?: boolean;
}

/**
 * Text wrapper that renders Manrope at the requested weight.
 * React Native cannot pick a weight from a single family, so we swap the
 * font family per weight (matching the design's `font:800 ...` shorthands).
 */
export function Text({
  weight = 500,
  size = 14,
  color = colors.textPrimary,
  lh,
  ls,
  center,
  uppercase,
  style,
  ...rest
}: TextProps) {
  return (
    <RNText
      {...rest}
      style={[
        {
          fontFamily: familyForWeight(weight),
          fontSize: size,
          color,
          ...(lh != null ? { lineHeight: lh } : null),
          ...(ls != null ? { letterSpacing: ls } : null),
          ...(center ? { textAlign: 'center' as const } : null),
          ...(uppercase ? { textTransform: 'uppercase' as const } : null),
        },
        style,
      ]}
    />
  );
}

export const textStyles = StyleSheet.create({});
