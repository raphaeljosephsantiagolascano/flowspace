import { Platform, ViewStyle } from 'react-native';

/** Approximations of the design's box-shadows for iOS/Android. */
function shadow(color: string, opacity: number, radius: number, y: number, elevation: number): ViewStyle {
  return Platform.select<ViewStyle>({
    ios: {
      shadowColor: color,
      shadowOpacity: opacity,
      shadowRadius: radius,
      shadowOffset: { width: 0, height: y },
    },
    android: { elevation },
    default: {},
  })!;
}

export const shadows = {
  // Subtle card lift
  card: shadow('#111827', 0.05, 3, 1, 1),
  // Slightly stronger card
  cardStrong: shadow('#141622', 0.08, 8, 4, 3),
  // Primary CTA glow
  primary: shadow('#5B57E0', 0.4, 14, 8, 6),
  // Small primary icon button
  primarySm: shadow('#5B57E0', 0.35, 10, 5, 4),
  // Floating action button
  fab: shadow('#5B57E0', 0.45, 16, 10, 8),
  // Popover menu
  menu: shadow('#141622', 0.22, 24, 12, 12),
  // Bottom sheet
  sheet: shadow('#141622', 0.3, 26, -8, 16),
  // Elevated stat tile
  stat: shadow('#141622', 0.1, 12, 4, 3),
} as const;
