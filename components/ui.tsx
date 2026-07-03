import React from 'react';
import { View, ViewStyle, StyleProp, StyleSheet, ScrollView } from 'react-native';
import { Text } from './Text';
import { Tap } from './Tap';
import { Icon, IconName } from './Icon';
import { colors } from '../theme/colors';
import { shadows } from '../theme/shadows';

/* ---------------- Card ---------------- */
export function Card({
  children,
  style,
  radius = 16,
  padded = true,
  onPress,
  elevation = 'card',
}: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  radius?: number;
  padded?: boolean;
  onPress?: () => void;
  elevation?: keyof typeof shadows | 'none';
}) {
  const base: ViewStyle = {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius,
    ...(padded ? { padding: 15 } : null),
    ...(elevation !== 'none' ? shadows[elevation] : null),
  };
  if (onPress) {
    return (
      <Tap onPress={onPress} style={[base, style]}>
        {children}
      </Tap>
    );
  }
  return <View style={[base, style]}>{children}</View>;
}

/* ---------------- Badge ---------------- */
export function Badge({
  label,
  fg,
  bg,
  size = 10,
  style,
}: {
  label: string;
  fg: string;
  bg: string;
  size?: number;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View style={[{ backgroundColor: bg, paddingHorizontal: 9, paddingVertical: 5, borderRadius: 8, alignSelf: 'flex-start' }, style]}>
      <Text weight={700} size={size} color={fg}>
        {label}
      </Text>
    </View>
  );
}

/* ---------------- ProgressBar ---------------- */
export function ProgressBar({
  pct,
  color,
  track = colors.surfaceSunken,
  height = 7,
  style,
}: {
  pct: number;
  color: string;
  track?: string;
  height?: number;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View style={[{ height, borderRadius: 99, backgroundColor: track, overflow: 'hidden' }, style]}>
      <View style={{ height: '100%', borderRadius: 99, backgroundColor: color, width: `${pct}%` }} />
    </View>
  );
}

/* ---------------- Avatar ---------------- */
export function Avatar({
  initials,
  color = colors.primary,
  size = 40,
  radius,
  fontSize,
  textColor = '#fff',
  border,
  style,
}: {
  initials: string;
  color?: string;
  size?: number;
  radius?: number;
  fontSize?: number;
  textColor?: string;
  border?: string;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View
      style={[
        {
          width: size,
          height: size,
          borderRadius: radius ?? size / 2,
          backgroundColor: color,
          alignItems: 'center',
          justifyContent: 'center',
          ...(border ? { borderWidth: 2, borderColor: border } : null),
        },
        style,
      ]}
    >
      <Text weight={800} size={fontSize ?? Math.round(size * 0.34)} color={textColor}>
        {initials}
      </Text>
    </View>
  );
}

export function AvatarGroup({ avatars, size = 24 }: { avatars: { initials: string; color: string }[]; size?: number }) {
  return (
    <View style={{ flexDirection: 'row' }}>
      {avatars.map((a, i) => (
        <Avatar
          key={i}
          initials={a.initials}
          color={a.color}
          size={size}
          fontSize={9}
          border={colors.surface}
          style={i > 0 ? { marginLeft: -8 } : undefined}
        />
      ))}
    </View>
  );
}

/* ---------------- StatCard ---------------- */
export function StatCard({ value, label, color = colors.textPrimary, valueSize = 22 }: { value: string; label: string; color?: string; valueSize?: number }) {
  return (
    <Card style={{ flex: 1, padding: 15 }} elevation="none">
      <Text weight={800} size={valueSize} color={color}>
        {value}
      </Text>
      <Text weight={600} size={12} color={colors.textFaint} style={{ marginTop: 3 }}>
        {label}
      </Text>
    </Card>
  );
}

/* ---------------- SectionHeader ---------------- */
export function SectionHeader({ title, actionLabel, onAction }: { title: string; actionLabel?: string; onAction?: () => void }) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 12 }}>
      <Text weight={700} size={16} color={colors.textPrimary}>
        {title}
      </Text>
      {actionLabel ? (
        <Tap onPress={onAction}>
          <Text weight={600} size={13} color={colors.primary}>
            {actionLabel}
          </Text>
        </Tap>
      ) : null}
    </View>
  );
}

/** Small uppercase group label */
export function GroupLabel({ children, style }: { children: string; style?: StyleProp<ViewStyle> }) {
  return (
    <Text weight={700} size={12} color={colors.textLabel} uppercase ls={0.7} style={[{ marginBottom: 12 }, style as any]}>
      {children}
    </Text>
  );
}

/* ---------------- IconButton ---------------- */
export function IconButton({
  name,
  onPress,
  size = 40,
  radius = 13,
  bg = colors.surface,
  border = colors.border,
  color = colors.textSecondary,
  iconSize = 20,
  strokeWidth = 1.9,
  style,
  elevation = 'none',
  children,
}: {
  name?: IconName;
  onPress?: () => void;
  size?: number;
  radius?: number;
  bg?: string;
  border?: string | null;
  color?: string;
  iconSize?: number;
  strokeWidth?: number;
  style?: StyleProp<ViewStyle>;
  elevation?: keyof typeof shadows | 'none';
  children?: React.ReactNode;
}) {
  return (
    <Tap
      onPress={onPress}
      style={[
        {
          width: size,
          height: size,
          borderRadius: radius,
          backgroundColor: bg,
          alignItems: 'center',
          justifyContent: 'center',
          ...(border ? { borderWidth: 1, borderColor: border } : null),
          ...(elevation !== 'none' ? shadows[elevation] : null),
        },
        style,
      ]}
    >
      {children ?? (name ? <Icon name={name} size={iconSize} color={color} strokeWidth={strokeWidth} /> : null)}
    </Tap>
  );
}

/** Round "+" add button used in screen headers */
export function AddButton({ onPress }: { onPress: () => void }) {
  return (
    <IconButton
      onPress={onPress}
      bg={colors.primary}
      border={null}
      color="#fff"
      iconSize={20}
      strokeWidth={2.4}
      elevation="primarySm"
    >
      <Icon name="plus" size={20} color="#fff" strokeWidth={2.4} />
    </IconButton>
  );
}

/* ---------------- EmptyState ---------------- */
export function EmptyState({
  icon,
  title,
  message,
  actionLabel,
  onAction,
  iconBg = colors.primaryTint,
  iconColor = colors.primary,
  padding = 56,
}: {
  icon: IconName;
  title?: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  iconBg?: string;
  iconColor?: string;
  padding?: number;
}) {
  return (
    <View style={{ alignItems: 'center', paddingVertical: padding, paddingHorizontal: 20, gap: 14 }}>
      <View style={{ width: 78, height: 78, borderRadius: 22, backgroundColor: iconBg, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name={icon} size={38} color={iconColor} strokeWidth={1.6} />
      </View>
      <View style={{ alignItems: 'center', gap: 5 }}>
        {title ? (
          <Text weight={700} size={16} color={colors.textPrimary}>
            {title}
          </Text>
        ) : null}
        <Text weight={500} size={14} lh={21} color={colors.textFaint} center style={{ maxWidth: 240 }}>
          {message}
        </Text>
      </View>
      {actionLabel ? (
        <Tap
          onPress={onAction}
          style={{ height: 44, paddingHorizontal: 20, borderRadius: 13, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' }}
        >
          <Text weight={700} size={14} color="#fff">
            {actionLabel}
          </Text>
        </Tap>
      ) : null}
    </View>
  );
}

/* ---------------- Checkbox (task tick) ---------------- */
export function Checkbox({ done, size = 22, radius = 7, onPress }: { done: boolean; size?: number; radius?: number; onPress?: () => void }) {
  const inner = (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        borderWidth: 2,
        borderColor: done ? colors.primary : colors.borderDashed,
        backgroundColor: done ? colors.primary : colors.surface,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {done ? <Icon name="check" size={Math.round(size * 0.6)} color="#fff" strokeWidth={3.4} /> : null}
    </View>
  );
  if (onPress) {
    return <Tap onPress={onPress} scale={0.9} hitSlop={8}>{inner}</Tap>;
  }
  return inner;
}

export const rowStyles = StyleSheet.create({
  between: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
});

/** Horizontal chip scroller */
export function ChipRow({ children, style }: { children: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ gap: 8, paddingHorizontal: 20 }}
      style={[{ marginHorizontal: -20 }, style]}
    >
      {children}
    </ScrollView>
  );
}

export function Chip({ label, active, onPress }: { label: string; active: boolean; onPress?: () => void }) {
  return (
    <Tap
      onPress={onPress}
      style={{
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 11,
        backgroundColor: active ? colors.textPrimary : colors.surface,
        borderWidth: 1,
        borderColor: active ? colors.textPrimary : colors.border,
      }}
    >
      <Text weight={600} size={13} color={active ? '#fff' : colors.textMuted}>
        {label}
      </Text>
    </Tap>
  );
}
