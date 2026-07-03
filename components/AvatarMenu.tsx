import React from 'react';
import { Modal, Pressable, View } from 'react-native';
import { useRouter, Href } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Text } from './Text';
import { Tap } from './Tap';
import { Icon, IconName } from './Icon';
import { colors, gradients } from '../theme/colors';
import { shadows } from '../theme/shadows';
import { user } from '../data/mock';

interface MenuItem {
  label: string;
  icon: IconName;
  color: string;
  href?: Href;
  danger?: boolean;
}

const ITEMS: MenuItem[] = [
  { label: 'Profile', icon: 'user', color: colors.textSecondary, href: '/profile' },
  { label: 'Notes', icon: 'note', color: colors.textSecondary, href: '/notes' },
  { label: 'Files', icon: 'file', color: colors.textSecondary, href: '/files' },
  { label: 'Settings', icon: 'gear', color: colors.textSecondary, href: '/settings' },
  { label: 'Sign out', icon: 'logout', color: colors.danger, href: '/login', danger: true },
];

export function AvatarMenu({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const go = (item: MenuItem) => {
    onClose();
    if (item.href) {
      if (item.danger) router.replace(item.href);
      else router.push(item.href);
    }
  };

  return (
    <Modal transparent visible={visible} animationType="fade" statusBarTranslucent onRequestClose={onClose}>
      <Pressable style={{ flex: 1, backgroundColor: 'rgba(20,22,34,0.42)' }} onPress={onClose}>
        <View
          style={{
            position: 'absolute',
            top: insets.top + 56,
            right: 20,
            width: 224,
            backgroundColor: colors.surface,
            borderWidth: 1,
            borderColor: colors.border,
            borderRadius: 18,
            overflow: 'hidden',
            ...shadows.menu,
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 11, padding: 15, borderBottomWidth: 1, borderBottomColor: colors.surfaceSunken }}>
            <LinearGradient colors={gradients.primaryAvatar} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' }}>
              <Text weight={800} size={14} color="#fff">
                {user.initials}
              </Text>
            </LinearGradient>
            <View>
              <Text weight={700} size={14} color={colors.textPrimary}>
                {user.name}
              </Text>
              <Text weight={500} size={12} color={colors.textFaint}>
                {user.email}
              </Text>
            </View>
          </View>
          {ITEMS.map((item) => (
            <Tap key={item.label} onPress={() => go(item)} style={{ flexDirection: 'row', alignItems: 'center', gap: 11, paddingHorizontal: 16, paddingVertical: 13 }}>
              <Icon name={item.icon} size={19} color={item.color} strokeWidth={1.9} />
              <Text weight={600} size={14} color={item.danger ? colors.danger : colors.textBody}>
                {item.label}
              </Text>
            </Tap>
          ))}
        </View>
      </Pressable>
    </Modal>
  );
}
