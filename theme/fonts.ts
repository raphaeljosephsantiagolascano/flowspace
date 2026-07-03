/** Manrope weight → loaded font family name (from @expo-google-fonts/manrope). */
export const fontFamily = {
  400: 'Manrope_400Regular',
  500: 'Manrope_500Medium',
  600: 'Manrope_600SemiBold',
  700: 'Manrope_700Bold',
  800: 'Manrope_800ExtraBold',
} as const;

export type FontWeightKey = keyof typeof fontFamily;

/** Map a numeric-ish weight to the nearest loaded Manrope family. */
export function familyForWeight(weight: number | FontWeightKey): string {
  const w = Number(weight);
  if (w >= 800) return fontFamily[800];
  if (w >= 700) return fontFamily[700];
  if (w >= 600) return fontFamily[600];
  if (w >= 500) return fontFamily[500];
  return fontFamily[400];
}

export const manropeFontMap = {
  Manrope_400Regular: require('@expo-google-fonts/manrope/400Regular/Manrope_400Regular.ttf'),
  Manrope_500Medium: require('@expo-google-fonts/manrope/500Medium/Manrope_500Medium.ttf'),
  Manrope_600SemiBold: require('@expo-google-fonts/manrope/600SemiBold/Manrope_600SemiBold.ttf'),
  Manrope_700Bold: require('@expo-google-fonts/manrope/700Bold/Manrope_700Bold.ttf'),
  Manrope_800ExtraBold: require('@expo-google-fonts/manrope/800ExtraBold/Manrope_800ExtraBold.ttf'),
};
