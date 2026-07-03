import React from 'react';
import { View, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text } from '../components/Text';
import { Icon } from '../components/Icon';
import { Card, IconButton } from '../components/ui';
import { colors, gradients } from '../theme/colors';
import { shadows } from '../theme/shadows';
import { projects, user } from '../data/mock';

const STATS = [
  { value: '6', label: 'Active projects', color: '#5B57E0' },
  { value: '48', label: 'Tasks done', color: '#12A594' },
  { value: '5', label: 'Notes', color: '#D98A2B' },
];

export default function Profile() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const activeProjects = projects.filter((p) => p.status === 'Active').slice(0, 3);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.canvas }} contentContainerStyle={{ paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
      <LinearGradient colors={gradients.profileHeader} start={{ x: 0, y: 0 }} end={{ x: 0.4, y: 1 }} style={{ paddingTop: insets.top + 12, paddingHorizontal: 20, paddingBottom: 60 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <IconButton size={38} radius={12} bg="rgba(255,255,255,0.2)" border={null} onPress={() => (router.canGoBack() ? router.back() : router.replace('/home'))}>
            <Icon name="chevronLeft" size={20} color="#fff" strokeWidth={2.2} />
          </IconButton>
          <IconButton size={38} radius={12} bg="rgba(255,255,255,0.2)" border={null} onPress={() => router.push('/settings')}>
            <Icon name="gear" size={19} color="#fff" strokeWidth={1.9} />
          </IconButton>
        </View>
        <View style={{ alignItems: 'center' }}>
          <View style={{ width: 88, height: 88, borderRadius: 26, backgroundColor: 'rgba(255,255,255,0.95)', alignItems: 'center', justifyContent: 'center', marginBottom: 14, ...shadows.cardStrong }}>
            <Text weight={800} size={30} color={colors.primary}>
              {user.initials}
            </Text>
          </View>
          <Text weight={800} size={22} color="#fff" style={{ marginBottom: 3 }}>
            {user.name}
          </Text>
          <Text weight={500} size={13} color="#D5D3F7">
            {user.email} · {user.joined.replace('Joined ', 'Joined ')}
          </Text>
        </View>
      </LinearGradient>

      <View style={{ paddingHorizontal: 20, marginTop: -38 }}>
        <View style={{ flexDirection: 'row', gap: 11, marginBottom: 24 }}>
          {STATS.map((s) => (
            <Card key={s.label} radius={16} elevation="stat" style={{ flex: 1, paddingVertical: 16, paddingHorizontal: 12, alignItems: 'center' }}>
              <Text weight={800} size={22} color={s.color}>
                {s.value}
              </Text>
              <Text weight={600} size={11} color={colors.textFaint} center style={{ marginTop: 4 }}>
                {s.label}
              </Text>
            </Card>
          ))}
        </View>

        <Text weight={700} size={12} color={colors.textLabel} uppercase ls={0.7} style={{ marginBottom: 12 }}>
          Active projects
        </Text>
        <View style={{ gap: 10, marginBottom: 24 }}>
          {activeProjects.map((p) => (
            <Card key={p.id} radius={14} elevation="none" onPress={() => router.push(`/project/${p.id}`)} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 13 }}>
              <View style={{ width: 38, height: 38, borderRadius: 11, backgroundColor: p.tintBg, alignItems: 'center', justifyContent: 'center' }}>
                <Text size={19}>{p.emoji}</Text>
              </View>
              <Text weight={700} size={14} color={colors.textPrimary} style={{ flex: 1 }}>
                {p.name}
              </Text>
              <Text weight={800} size={13} color={p.color}>
                {p.progress}%
              </Text>
            </Card>
          ))}
        </View>

        <Text weight={700} size={12} color={colors.textLabel} uppercase ls={0.7} style={{ marginBottom: 12 }}>
          Connected plugins
        </Text>
        <Card radius={14} elevation="none" style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14 }}>
          <View style={{ width: 38, height: 38, borderRadius: 11, backgroundColor: '#FBF0E1', alignItems: 'center', justifyContent: 'center' }}>
            <Text weight={800} size={12} color="#D98A2B">
              Bu
            </Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text weight={700} size={14} color={colors.textPrimary}>
              Budget Tracker
            </Text>
            <Text weight={500} size={12} color={colors.textFaint}>
              Connected
            </Text>
          </View>
          <View style={{ width: 9, height: 9, borderRadius: 5, backgroundColor: colors.teal }} />
        </Card>
      </View>
    </ScrollView>
  );
}
