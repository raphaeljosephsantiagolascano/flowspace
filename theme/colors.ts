/**
 * FlowSpace color system — a calm, premium palette.
 * Soft neutral canvas, indigo primary, with teal / amber / rose / blue accents.
 */
export const colors = {
  // Canvas & surfaces
  canvas: '#F6F5F2',
  surface: '#FFFFFF',
  surfaceMuted: '#F8F7F4',
  surfaceSunken: '#F0EFEA',
  surfaceChip: '#F4F3F0',
  skeleton: '#EEEDE9',

  // Borders
  border: '#ECEBE6',
  borderStrong: '#E3E1DB',
  borderDashed: '#D6D4CE',

  // Text
  textPrimary: '#1F2329',
  textBody: '#3A3A34',
  textSecondary: '#4B4B45',
  textMuted: '#6B7280',
  textFaint: '#9A9A90',
  textLabel: '#8A8A82',
  textPlaceholder: '#B0B0A6',
  textDisabled: '#A8A89F',

  // Brand
  primary: '#5B57E0',
  primaryDeep: '#4B48C7',
  primaryLight: '#7B78EC',
  primaryLighter: '#8B78EC',
  primaryTint: '#EDECFB',

  // Accents
  teal: '#12A594',
  tealDeep: '#0E7A63',
  tealTint: '#E3F5F1',
  amber: '#D98A2B',
  amberDeep: '#B47420',
  amberText: '#C77A1E',
  amberTint: '#FBF0E1',
  amberTintAlt: '#FBF1E3',
  amberNoteBg: '#FBF7EE',
  amberNoteBorder: '#F0E4CE',
  rose: '#DE6E8C',
  roseTint: '#FBE9EF',
  blue: '#3B9EDB',
  blueTint: '#E4F1FA',
  violet: '#8B5CF6',
  violetTint: '#F0EAFB',

  // Feedback
  danger: '#E5645E',
  dangerTint: '#FCEBEA',

  // Dark panels
  ink: '#2B2A46',
  inkGradientEnd: '#3C3A66',

  white: '#FFFFFF',
  black: '#0D0E12',
} as const;

// Gradients (used with expo-linear-gradient-free approach via nested Views / RN not needed — we use solid or SVG)
export const gradients = {
  primary: ['#5B57E0', '#7B78EC'] as const,
  primaryAvatar: ['#5B57E0', '#8B78EC'] as const,
  overviewCard: ['#2B2A46', '#3C3A66'] as const,
  teal: ['#12A594', '#39C3A9'] as const,
  amber: ['#D98A2B', '#E8A94E'] as const,
  profileHeader: ['#5B57E0', '#7B78EC'] as const,
};

/** Priority → [foreground, background] */
export const priorityStyle: Record<string, [string, string]> = {
  Urgent: ['#E5645E', '#FCEBEA'],
  High: ['#C77A1E', '#FBF0E1'],
  Medium: ['#5B57E0', '#EDECFB'],
  Low: ['#7A8089', '#EEEDE9'],
};

/** Status → [foreground, background] */
export const statusStyle: Record<string, [string, string]> = {
  Active: ['#0E7A63', '#E3F5F1'],
  Planning: ['#4B48C7', '#EDECFB'],
  Paused: ['#B47420', '#FBF1E3'],
  Completed: ['#55606E', '#EEF0F2'],
  'To Do': ['#7A8089', '#EEEDE9'],
  'In Progress': ['#4B48C7', '#EDECFB'],
  'For Review': ['#B47420', '#FBF1E3'],
  Done: ['#0E7A63', '#E3F5F1'],
};

/** Plugin status → [foreground, background] */
export const pluginStatusStyle: Record<string, [string, string]> = {
  Connected: ['#0E7A63', '#E3F5F1'],
  'Coming Soon': ['#7A8089', '#EEEDE9'],
  'Available Soon': ['#4B48C7', '#EDECFB'],
  Disabled: ['#A8A89F', '#F0EFEA'],
};
