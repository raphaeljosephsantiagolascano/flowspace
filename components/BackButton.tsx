import React from 'react';
import { useRouter, Href } from 'expo-router';
import { IconButton } from './ui';
import { colors } from '../theme/colors';

/** Back chevron button. Navigates back, or to `to` if provided. */
export function BackButton({ to, bg = colors.surface, border = colors.border, color = colors.textBody }: { to?: Href; bg?: string; border?: string | null; color?: string }) {
  const router = useRouter();
  const onPress = () => {
    if (to) router.replace(to);
    else if (router.canGoBack()) router.back();
    else router.replace('/home');
  };
  return (
    <IconButton name="chevronLeft" onPress={onPress} size={38} radius={12} bg={bg} border={border} color={color} iconSize={20} strokeWidth={2.2} />
  );
}
