import React, { useState } from 'react';
import { View } from 'react-native';
import { Screen } from '../components/Screen';
import { Text } from '../components/Text';
import { Icon } from '../components/Icon';
import { AddButton, ChipRow, Chip } from '../components/ui';
import { BackButton } from '../components/BackButton';
import { NoteCard } from '../components/cards';
import { colors } from '../theme/colors';
import { useApp } from '../data/store';
import { notes } from '../data/mock';

const TAGS = ['All', 'ideas', 'meeting', 'research', 'planning', 'content'];

export default function Notes() {
  const { openSheet } = useApp();
  const [tag, setTag] = useState('All');
  const list = tag === 'All' ? notes : notes.filter((n) => n.tags.includes(tag));

  return (
    <Screen topPad={12}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <BackButton />
          <Text weight={800} size={24} color={colors.textPrimary} ls={-0.5}>
            Notes
          </Text>
        </View>
        <AddButton onPress={() => openSheet('createNote')} />
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: 14, paddingVertical: 12, paddingHorizontal: 15, marginBottom: 16 }}>
        <Icon name="search" size={18} color={colors.textPlaceholder} strokeWidth={2} />
        <Text weight={500} size={14} color={colors.textPlaceholder}>
          Search notes…
        </Text>
      </View>

      <View style={{ marginBottom: 18 }}>
        <ChipRow>
          {TAGS.map((t) => (
            <Chip key={t} label={t === 'All' ? t : `#${t}`} active={tag === t} onPress={() => setTag(t)} />
          ))}
        </ChipRow>
      </View>

      <View style={{ gap: 12 }}>
        {list.map((n) => (
          <NoteCard key={n.id} note={n} />
        ))}
      </View>
    </Screen>
  );
}
