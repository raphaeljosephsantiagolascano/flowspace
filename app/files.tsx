import React from 'react';
import { View } from 'react-native';
import { Screen } from '../components/Screen';
import { Text } from '../components/Text';
import { AddButton } from '../components/ui';
import { BackButton } from '../components/BackButton';
import { FileCard } from '../components/cards';
import { colors } from '../theme/colors';
import { useApp } from '../data/store';
import { files } from '../data/mock';

export default function Files() {
  const { openSheet } = useApp();
  return (
    <Screen topPad={12}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <BackButton />
          <Text weight={800} size={24} color={colors.textPrimary} ls={-0.5}>
            Files
          </Text>
        </View>
        <AddButton onPress={() => openSheet('quickAdd')} />
      </View>
      <Text weight={500} size={14} lh={21} color={colors.textFaint} style={{ marginBottom: 18 }}>
        Add links to files from Drive, Figma, GitHub and more.
      </Text>

      <View style={{ gap: 11 }}>
        {files.map((f) => (
          <FileCard key={f.id} file={f} />
        ))}
      </View>
    </Screen>
  );
}
