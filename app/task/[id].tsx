import React from 'react';
import { View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Screen } from '../../components/Screen';
import { Text } from '../../components/Text';
import { Tap } from '../../components/Tap';
import { Icon } from '../../components/Icon';
import { Card, Badge, Checkbox, GroupLabel } from '../../components/ui';
import { BackButton } from '../../components/BackButton';
import { colors, priorityStyle, statusStyle } from '../../theme/colors';
import { useApp } from '../../data/store';
import { tasks, projects } from '../../data/mock';

const CHECKLIST = [
  { label: 'Sketch initial layout', done: true },
  { label: 'Build the component', done: true },
  { label: 'Add empty & error states', done: false },
];

export default function TaskDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { isDone, toggleDone } = useApp();

  const task = tasks.find((t) => t.id === id) ?? tasks[0];
  const [prFg, prBg] = priorityStyle[task.priority];
  const [stFg, stBg] = statusStyle[task.status];
  const done = isDone(task);

  const openProject = () => {
    const p = projects.find((pr) => pr.name === task.project);
    if (p) router.push(`/project/${p.id}`);
  };

  return (
    <Screen topPad={12}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <BackButton to="/tasks" />
        <Tap>
          <Text weight={600} size={13} color={colors.danger}>
            Delete
          </Text>
        </Tap>
      </View>

      <View style={{ flexDirection: 'row', gap: 9, marginBottom: 12 }}>
        <Badge label={`${task.priority} priority`} fg={prFg} bg={prBg} size={11} style={{ paddingHorizontal: 11, paddingVertical: 5, borderRadius: 8 }} />
        <Badge label={done ? 'Done' : task.status} fg={done ? colors.tealDeep : stFg} bg={done ? colors.tealTint : stBg} size={11} style={{ paddingHorizontal: 11, paddingVertical: 5, borderRadius: 8 }} />
      </View>

      <Text weight={800} size={24} lh={30} color={colors.textPrimary} ls={-0.4} style={{ marginBottom: 14 }}>
        {task.title}
      </Text>

      <Tap onPress={openProject} style={{ flexDirection: 'row', alignSelf: 'flex-start', alignItems: 'center', gap: 7, backgroundColor: colors.surfaceChip, paddingHorizontal: 12, paddingVertical: 7, borderRadius: 10, marginBottom: 20 }}>
        <View style={{ width: 8, height: 8, borderRadius: 3, backgroundColor: task.projColor }} />
        <Text weight={600} size={12.5} color={colors.textSecondary}>
          {task.project}
        </Text>
      </Tap>

      <Text weight={500} size={15} lh={24} color="#5A5A52" style={{ marginBottom: 22 }}>
        {task.desc}
      </Text>

      <View style={{ flexDirection: 'row', gap: 11, marginBottom: 22 }}>
        <Card radius={14} elevation="none" style={{ flex: 1, padding: 14 }}>
          <Text weight={600} size={11} color={colors.textFaint} style={{ marginBottom: 5 }}>
            Due date
          </Text>
          <Text weight={700} size={15} color={colors.textPrimary}>
            {task.dueLabel}
          </Text>
        </Card>
        <Card radius={14} elevation="none" style={{ flex: 1, padding: 14 }}>
          <Text weight={600} size={11} color={colors.textFaint} style={{ marginBottom: 5 }}>
            Assigned to
          </Text>
          <Text weight={700} size={15} color={colors.textPrimary}>
            {task.assignee ?? 'Unassigned'}
          </Text>
        </Card>
      </View>

      <GroupLabel>Checklist</GroupLabel>
      <Card radius={15} elevation="none" style={{ paddingVertical: 6, paddingHorizontal: 14, marginBottom: 22 }}>
        {CHECKLIST.map((c, i) => (
          <View
            key={c.label}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 12,
              paddingVertical: 11,
              borderBottomWidth: i === CHECKLIST.length - 1 ? 0 : 1,
              borderBottomColor: colors.surfaceSunken,
            }}
          >
            <Checkbox done={c.done} size={20} radius={6} />
            <Text
              weight={500}
              size={14}
              color={c.done ? colors.textPlaceholder : colors.textPrimary}
              style={{ textDecorationLine: c.done ? 'line-through' : 'none' }}
            >
              {c.label}
            </Text>
          </View>
        ))}
      </Card>

      <View style={{ flexDirection: 'row', gap: 11, marginBottom: 22 }}>
        {[
          { icon: '💬', label: 'Comments' },
          { icon: '📎', label: 'Attachments' },
        ].map((b) => (
          <View key={b.label} style={{ flex: 1, backgroundColor: colors.surfaceMuted, borderWidth: 1, borderColor: colors.borderDashed, borderStyle: 'dashed', borderRadius: 14, padding: 16, alignItems: 'center' }}>
            <Text weight={600} size={12} color={colors.textFaint}>
              {b.icon} {b.label}
            </Text>
            <Text weight={500} size={11} color={colors.textPlaceholder} style={{ marginTop: 4 }}>
              Coming soon
            </Text>
          </View>
        ))}
      </View>

      <View style={{ flexDirection: 'row', gap: 11 }}>
        <Tap
          onPress={() => toggleDone(task.id)}
          style={{ flex: 1, height: 52, borderRadius: 15, backgroundColor: done ? colors.tealTint : colors.teal, alignItems: 'center', justifyContent: 'center' }}
        >
          <Text weight={700} size={15} color={done ? colors.tealDeep : '#fff'}>
            {done ? 'Completed ✓' : 'Mark as Done'}
          </Text>
        </Tap>
        <Tap style={{ width: 52, height: 52, borderRadius: 15, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.borderStrong, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="edit" size={20} color={colors.textSecondary} strokeWidth={2} />
        </Tap>
      </View>
    </Screen>
  );
}
