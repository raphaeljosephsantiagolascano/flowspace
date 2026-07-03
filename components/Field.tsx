import React from 'react';
import { View, TextInput, TextInputProps, ViewStyle, StyleProp } from 'react-native';
import { Text } from './Text';
import { Tap } from './Tap';
import { Icon } from './Icon';
import { colors } from '../theme/colors';
import { familyForWeight } from '../theme/fonts';

interface FieldProps extends TextInputProps {
  label?: string;
  rightLabel?: string;
  onRightPress?: () => void;
  height?: number;
  bg?: string;
  containerStyle?: StyleProp<ViewStyle>;
}

/** Labeled text input matching the design's form fields. */
export function Input({
  label,
  rightLabel,
  onRightPress,
  height = 52,
  bg = colors.surface,
  containerStyle,
  style,
  ...rest
}: FieldProps) {
  return (
    <View style={[{ gap: 7 }, containerStyle]}>
      {label || rightLabel ? (
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          {label ? (
            <Text weight={600} size={13} color={colors.textSecondary}>
              {label}
            </Text>
          ) : (
            <View />
          )}
          {rightLabel ? (
            <Tap onPress={onRightPress}>
              <Text weight={600} size={12} color={colors.primary}>
                {rightLabel}
              </Text>
            </Tap>
          ) : null}
        </View>
      ) : null}
      <TextInput
        placeholderTextColor={colors.textPlaceholder}
        style={[
          {
            height,
            borderWidth: 1,
            borderColor: colors.borderStrong,
            borderRadius: 14,
            backgroundColor: bg,
            paddingHorizontal: 16,
            fontFamily: familyForWeight(500),
            fontSize: 15,
            color: colors.textPrimary,
          },
          style,
        ]}
        {...rest}
      />
    </View>
  );
}

export function TextArea({
  label,
  rows = 3,
  bg = colors.surface,
  containerStyle,
  style,
  ...rest
}: FieldProps & { rows?: number }) {
  return (
    <View style={[{ gap: 7 }, containerStyle]}>
      {label ? (
        <Text weight={600} size={13} color={colors.textSecondary}>
          {label}
        </Text>
      ) : null}
      <TextInput
        multiline
        textAlignVertical="top"
        placeholderTextColor={colors.textPlaceholder}
        style={[
          {
            minHeight: rows * 22 + 12,
            borderWidth: 1,
            borderColor: colors.borderStrong,
            borderRadius: 13,
            backgroundColor: bg,
            paddingHorizontal: 15,
            paddingVertical: 12,
            fontFamily: familyForWeight(500),
            fontSize: 14,
            lineHeight: 22,
            color: colors.textPrimary,
          },
          style,
        ]}
        {...rest}
      />
    </View>
  );
}

/** Fake select row (placeholder action) — value + chevron. */
export function SelectRow({
  label,
  value,
  placeholder,
  bg = colors.surfaceMuted,
  onPress,
}: {
  label?: string;
  value?: string;
  placeholder?: string;
  bg?: string;
  onPress?: () => void;
}) {
  return (
    <View style={{ gap: 7 }}>
      {label ? (
        <Text weight={600} size={13} color={colors.textSecondary}>
          {label}
        </Text>
      ) : null}
      <Tap
        onPress={onPress}
        style={{
          height: 50,
          borderWidth: 1,
          borderColor: colors.borderStrong,
          borderRadius: 13,
          backgroundColor: bg,
          paddingHorizontal: 15,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Text weight={500} size={15} color={value ? colors.textPrimary : colors.textFaint}>
          {value ?? placeholder}
        </Text>
        <Icon name="chevronDown" size={18} color={colors.textFaint} strokeWidth={2} />
      </Tap>
    </View>
  );
}

/** Read-only display box (e.g. date/time in sheets) */
export function DisplayBox({ label, value, bg = colors.surfaceMuted }: { label?: string; value: string; bg?: string }) {
  return (
    <View style={{ gap: 7, flex: 1 }}>
      {label ? (
        <Text weight={600} size={13} color={colors.textSecondary}>
          {label}
        </Text>
      ) : null}
      <View
        style={{
          height: 50,
          borderWidth: 1,
          borderColor: colors.borderStrong,
          borderRadius: 13,
          backgroundColor: bg,
          paddingHorizontal: 15,
          justifyContent: 'center',
        }}
      >
        <Text weight={500} size={15} color={colors.textPrimary}>
          {value}
        </Text>
      </View>
    </View>
  );
}
