import React, { useState } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { Text } from '../../components/Text';
import { Screen } from '../../components/Screen';
import { AddButton, ChipRow, Chip, EmptyState } from '../../components/ui';
import { TaskCard } from '../../components/cards';
import { taskVM } from '../../components/vm';
import { colors } from '../../theme/colors';
import { useApp } from '../../data/store';
import { tasks } from '../../data/mock';

const FILTERS = ['Today', 'Upcoming', 'Overdue', 'Completed', 'All'];

export default function Tasks() {
  const router = useRouter();
  const { openSheet, isDone, toggleDone } = useApp();
  const [filter, setFilter] = useState('Today');

  const list = tasks
    .map((t) => taskVM(t, isDone(t)))
    .filter((t) => {
      if (filter === 'Today') return t.bucket === 'today';
      if (filter === 'Upcoming') return t.bucket === 'upcoming';
      if (filter === 'Overdue') return t.bucket === 'overdue';
      if (filter === 'Completed') return t.done;
      return true;
    });

  return (
    <Screen topPad={10}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
        <Text weight={800} size={24} color={colors.textPrimary} ls={-0.5}>
          Tasks
        </Text>
        <AddButton onPress={() => openSheet('createTask')} />
      </View>
      <Text weight={500} size={14} color={colors.textFaint} style={{ marginBottom: 16 }}>
        {list.length} task{list.length === 1 ? '' : 's'}
      </Text>

      <View style={{ marginBottom: 18 }}>
        <ChipRow>
          {FILTERS.map((f) => (
            <Chip key={f} label={f} active={filter === f} onPress={() => setFilter(f)} />
          ))}
        </ChipRow>
      </View>

      {list.length === 0 ? (
        <EmptyState
          icon="tasks"
          title="All clear here"
          message="Nothing in this view. Add a task or switch filters to see more."
          actionLabel="Create Task"
          onAction={() => openSheet('createTask')}
        />
      ) : (
        <View style={{ gap: 10 }}>
          {list.map((t) => (
            <TaskCard key={t.id} task={t} onPress={() => router.push(`/task/${t.id}`)} onToggle={() => toggleDone(t.id)} />
          ))}
        </View>
      )}
    </Screen>
  );
}
