import React from 'react';
import { View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Screen } from '../../components/Screen';
import { Text } from '../../components/Text';
import { Tap } from '../../components/Tap';
import { Icon } from '../../components/Icon';
import { Card, GroupLabel } from '../../components/ui';
import { BackButton } from '../../components/BackButton';
import { Button } from '../../components/Button';
import { colors } from '../../theme/colors';
import { events, projects } from '../../data/mock';

const PARTICIPANTS = [
  { initials: 'AR', color: '#5B57E0', name: 'Alex Rivera' },
  { initials: 'SC', color: '#12A594', name: 'Sam Chen' },
  { initials: 'MI', color: '#DE8A2E', name: 'Maya Idris' },
];

export default function MeetingDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const event = events.find((e) => e.id === id) ?? events[0];

  const openProject = () => {
    const p = projects.find((pr) => pr.name === event.project);
    if (p) router.push(`/project/${p.id}`);
  };

  return (
    <Screen topPad={12}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <BackButton to="/calendar" />
        <Tap>
          <Text weight={600} size={13} color={colors.danger}>
            Delete
          </Text>
        </Tap>
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7, marginBottom: 12 }}>
        <View style={{ width: 9, height: 9, borderRadius: 3, backgroundColor: event.typeColor }} />
        <Text weight={700} size={11} color={event.typeColor} uppercase ls={0.5}>
          {event.type}
        </Text>
      </View>

      <Text weight={800} size={24} color={colors.textPrimary} ls={-0.4} style={{ marginBottom: 16 }}>
        {event.title}
      </Text>

      <View style={{ gap: 11, marginBottom: 22 }}>
        <Card radius={14} elevation="none" style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14 }}>
          <Icon name="calendarEvent" size={20} color={colors.primary} strokeWidth={1.9} />
          <Text weight={600} size={14} color={colors.textPrimary}>
            {event.mon} {event.day}, 2026 · {event.time}
          </Text>
        </Card>
        <Card radius={14} elevation="none" onPress={openProject} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14 }}>
          <Icon name="folder" size={20} color={colors.teal} strokeWidth={1.9} />
          <Text weight={600} size={14} color={colors.textPrimary}>
            {event.project}
          </Text>
        </Card>
      </View>

      <Text weight={500} size={15} lh={24} color="#5A5A52" style={{ marginBottom: 22 }}>
        {event.desc}
      </Text>

      <GroupLabel>Participants</GroupLabel>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 22 }}>
        {PARTICIPANTS.map((p) => (
          <View key={p.initials} style={{ flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: 99, paddingVertical: 6, paddingLeft: 6, paddingRight: 12 }}>
            <View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: p.color, alignItems: 'center', justifyContent: 'center' }}>
              <Text weight={700} size={10} color="#fff">
                {p.initials}
              </Text>
            </View>
            <Text weight={600} size={12.5} color={colors.textPrimary}>
              {p.name}
            </Text>
          </View>
        ))}
      </View>

      <GroupLabel>Meeting link</GroupLabel>
      <View style={{ backgroundColor: colors.surfaceSunken, borderWidth: 1, borderColor: colors.borderDashed, borderStyle: 'dashed', borderRadius: 15, padding: 16, marginBottom: 22 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10 }}>
          <Icon name="video" size={20} color={colors.textFaint} strokeWidth={1.8} />
          <Text weight={500} size={13} lh={19} color={colors.textMuted} style={{ flex: 1 }}>
            Connect Google Meet later to generate meeting links automatically.
          </Text>
        </View>
        <View style={{ height: 44, borderWidth: 1, borderColor: colors.borderStrong, borderRadius: 12, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center' }}>
          <Text weight={700} size={13} color={colors.textFaint}>
            Copy meeting link
          </Text>
        </View>
      </View>

      <Button label="Edit meeting" height={52} radius={15} fontSize={15} />
    </Screen>
  );
}
