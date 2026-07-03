import React from 'react';
import { View, ScrollView, ViewStyle, StyleProp } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../theme/colors';

interface ScreenProps {
  children: React.ReactNode;
  scroll?: boolean;
  /** horizontal padding (default 20) */
  px?: number;
  /** extra top padding beyond the safe-area inset (default 14) */
  topPad?: number;
  /** bottom padding to clear tab bar / give breathing room (default 40) */
  bottomPad?: number;
  background?: string;
  contentStyle?: StyleProp<ViewStyle>;
  /** when true, no horizontal padding (screen manages its own, e.g. full-bleed headers) */
  bleed?: boolean;
}

/** Standard screen scaffold: safe-area aware, canvas background, optional scroll. */
export function Screen({
  children,
  scroll = true,
  px = 20,
  topPad = 14,
  bottomPad = 40,
  background = colors.canvas,
  contentStyle,
  bleed = false,
}: ScreenProps) {
  const insets = useSafeAreaInsets();
  const pad: ViewStyle = {
    paddingTop: insets.top + topPad,
    paddingBottom: bottomPad,
    ...(bleed ? null : { paddingHorizontal: px }),
  };

  if (!scroll) {
    return <View style={[{ flex: 1, backgroundColor: background }, pad, contentStyle]}>{children}</View>;
  }
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: background }}
      contentContainerStyle={[pad, contentStyle]}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      {children}
    </ScrollView>
  );
}
