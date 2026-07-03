import React from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { Text } from '../../components/Text';
import { Screen } from '../../components/Screen';
import { GroupLabel } from '../../components/ui';
import { PluginCard } from '../../components/cards';
import { colors } from '../../theme/colors';
import { pluginGroups } from '../../data/mock';

export default function Plugins() {
  const router = useRouter();
  return (
    <Screen topPad={10}>
      <Text weight={800} size={24} color={colors.textPrimary} ls={-0.5} style={{ marginBottom: 4 }}>
        Plugins
      </Text>
      <Text weight={500} size={14} lh={21} color={colors.textFaint} style={{ marginBottom: 22 }}>
        Extend your workspace. Connect tools when you need them.
      </Text>

      {pluginGroups.map((g) => (
        <View key={g.label} style={{ marginBottom: 26 }}>
          <GroupLabel>{g.label}</GroupLabel>
          <View style={{ gap: 10 }}>
            {g.items.map((p) => (
              <PluginCard key={p.id} plugin={p} onPress={() => router.push(`/plugin/${p.id}`)} />
            ))}
          </View>
        </View>
      ))}
    </Screen>
  );
}
