import React from 'react';
import { View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Screen } from '../../components/Screen';
import { Text } from '../../components/Text';
import { Tap } from '../../components/Tap';
import { Icon } from '../../components/Icon';
import { Card, Badge, GroupLabel } from '../../components/ui';
import { Button } from '../../components/Button';
import { colors } from '../../theme/colors';
import { allPlugins } from '../../data/mock';
import { pluginDetail } from '../../data/pluginDetail';

export default function PluginDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const plugin = allPlugins().find((p) => p.id === id) ?? allPlugins()[0];
  const d = pluginDetail(plugin);

  return (
    <Screen topPad={12}>
      <Tap onPress={() => router.back()} style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 22 }}>
        <Icon name="chevronLeft" size={18} color={colors.textLabel} strokeWidth={2.2} />
        <Text weight={600} size={14} color={colors.textLabel}>
          Back to Plugins
        </Text>
      </Tap>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 15, marginBottom: 18 }}>
        <View style={{ width: 62, height: 62, borderRadius: 18, backgroundColor: plugin.iconBg, alignItems: 'center', justifyContent: 'center' }}>
          <Text weight={800} size={20} color={plugin.iconFg}>
            {plugin.glyph}
          </Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text weight={700} size={10} color={colors.textFaint} uppercase ls={0.5}>
            {d.category}
          </Text>
          <Text weight={800} size={22} color={colors.textPrimary} ls={-0.4} style={{ marginTop: 2, marginBottom: 6 }}>
            {plugin.name}
          </Text>
          <Badge label={plugin.status} fg={d.statusFg} bg={d.statusBg} size={10} style={{ paddingHorizontal: 10, paddingVertical: 4 }} />
        </View>
      </View>

      <Text weight={500} size={15} lh={24} color="#5A5A52" style={{ marginBottom: 20 }}>
        {d.desc}
      </Text>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 11, backgroundColor: colors.amberNoteBg, borderWidth: 1, borderColor: colors.amberNoteBorder, borderRadius: 14, padding: 14, marginBottom: 24 }}>
        <Icon name="info" size={20} color={colors.amberDeep} strokeWidth={1.9} />
        <Text weight={600} size={13} lh={19} color="#8A6420" style={{ flex: 1 }}>
          {d.statusNote}
        </Text>
      </View>

      <GroupLabel>{d.featureHeading}</GroupLabel>
      <View style={{ gap: 11, marginBottom: 24 }}>
        {d.features.map((f, i) => (
          <Card key={i} radius={15} elevation="none" style={{ padding: 15 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 11, marginBottom: f.rich ? 10 : 0 }}>
              <View style={{ width: 36, height: 36, borderRadius: 11, backgroundColor: plugin.iconBg, alignItems: 'center', justifyContent: 'center' }}>
                <Text size={17}>{f.emoji}</Text>
              </View>
              <Text weight={700} size={14} color={colors.textPrimary} style={{ flex: 1 }}>
                {f.title}
              </Text>
            </View>
            {f.rich && f.desc ? (
              <Text weight={500} size={12.5} lh={19} color={colors.textFaint}>
                {f.desc}
              </Text>
            ) : null}
          </Card>
        ))}
      </View>

      <View style={{ backgroundColor: colors.surfaceMuted, borderWidth: 1, borderColor: colors.borderDashed, borderStyle: 'dashed', borderRadius: 14, padding: 15, marginBottom: 22 }}>
        <Text weight={500} size={13} lh={20} color={colors.textMuted}>
          {d.footerNote}
        </Text>
      </View>

      <View style={{ gap: 11 }}>
        <Button label={d.primaryBtn} height={53} radius={15} />
        <Button label="Back to Plugins" variant="secondary" height={53} radius={15} fontSize={15} onPress={() => router.back()} />
      </View>
    </Screen>
  );
}
