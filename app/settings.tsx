import React from 'react';
import { View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Screen } from '../components/Screen';
import { Text } from '../components/Text';
import { Tap } from '../components/Tap';
import { Icon } from '../components/Icon';
import { BackButton } from '../components/BackButton';
import { colors, gradients } from '../theme/colors';
import { user } from '../data/mock';
import { settingsSections } from '../data/settings';

export default function Settings() {
  return (
    <Screen topPad={12}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 24 }}>
        <BackButton to="/home" />
        <Text weight={800} size={24} color={colors.textPrimary} ls={-0.5}>
          Settings
        </Text>
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: 16, padding: 16, marginBottom: 24 }}>
        <LinearGradient colors={gradients.primaryAvatar} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ width: 56, height: 56, borderRadius: 16, alignItems: 'center', justifyContent: 'center' }}>
          <Text weight={800} size={18} color="#fff">
            {user.initials}
          </Text>
        </LinearGradient>
        <View style={{ flex: 1 }}>
          <Text weight={700} size={16} color={colors.textPrimary}>
            {user.name}
          </Text>
          <Text weight={500} size={13} color={colors.textFaint}>
            {user.email}
          </Text>
        </View>
        <Tap style={{ backgroundColor: colors.primaryTint, paddingHorizontal: 12, paddingVertical: 7, borderRadius: 9 }}>
          <Text weight={600} size={12} color={colors.primary}>
            Edit
          </Text>
        </Tap>
      </View>

      {settingsSections.map((section) => (
        <View key={section.label} style={{ marginBottom: 22 }}>
          <Text weight={700} size={12} color={colors.textLabel} uppercase ls={0.7} style={{ marginBottom: 11 }}>
            {section.label}
          </Text>
          <View style={{ backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: 16, overflow: 'hidden' }}>
            {section.rows.map((row, i) => (
              <Tap
                key={row.label}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 13,
                  paddingVertical: 14,
                  paddingHorizontal: 16,
                  borderBottomWidth: i === section.rows.length - 1 ? 0 : 1,
                  borderBottomColor: colors.surfaceSunken,
                }}
              >
                <View style={{ width: 34, height: 34, borderRadius: 10, backgroundColor: row.iconBg, alignItems: 'center', justifyContent: 'center' }}>
                  <Icon name={row.icon} size={18} color={row.iconColor} strokeWidth={1.9} />
                </View>
                <Text weight={600} size={14} color={row.danger ? colors.danger : colors.textPrimary} style={{ flex: 1 }}>
                  {row.label}
                </Text>
                {row.value ? (
                  <Text weight={500} size={13} color={colors.textPlaceholder}>
                    {row.value}
                  </Text>
                ) : null}
              </Tap>
            ))}
          </View>
        </View>
      ))}
    </Screen>
  );
}
