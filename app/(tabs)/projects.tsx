import React, { useState } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { Text } from '../../components/Text';
import { Screen } from '../../components/Screen';
import { AddButton, ChipRow, Chip } from '../../components/ui';
import { ProjectCard } from '../../components/cards';
import { colors } from '../../theme/colors';
import { useApp } from '../../data/store';
import { projects } from '../../data/mock';

const FILTERS = ['All', 'Active', 'Private', 'Shared', 'Completed'];

export default function Projects() {
  const router = useRouter();
  const { openSheet } = useApp();
  const [filter, setFilter] = useState('All');

  const list = projects.filter((p) => {
    if (filter === 'Active') return p.status === 'Active';
    if (filter === 'Private') return !p.shared;
    if (filter === 'Shared') return p.shared;
    if (filter === 'Completed') return p.status === 'Completed';
    return true;
  });

  return (
    <Screen topPad={10}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
        <Text weight={800} size={24} color={colors.textPrimary} ls={-0.5}>
          Projects
        </Text>
        <AddButton onPress={() => openSheet('createProject')} />
      </View>
      <Text weight={500} size={14} color={colors.textFaint} style={{ marginBottom: 16 }}>
        {list.length} project{list.length === 1 ? '' : 's'}
      </Text>

      <View style={{ marginBottom: 18 }}>
        <ChipRow>
          {FILTERS.map((f) => (
            <Chip key={f} label={f} active={filter === f} onPress={() => setFilter(f)} />
          ))}
        </ChipRow>
      </View>

      <View style={{ gap: 12 }}>
        {list.map((p) => (
          <ProjectCard key={p.id} project={p} onPress={() => router.push(`/project/${p.id}`)} />
        ))}
      </View>
    </Screen>
  );
}
