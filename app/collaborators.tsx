import React from 'react';
import { View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Screen } from '../components/Screen';
import { Text } from '../components/Text';
import { Tap } from '../components/Tap';
import { Icon } from '../components/Icon';
import { GroupLabel, Badge } from '../components/ui';
import { BackButton } from '../components/BackButton';
import { Button } from '../components/Button';
import { colors, gradients } from '../theme/colors';
import { useApp } from '../data/store';
import { projects, collaboratorsFor, user } from '../data/mock';

export default function Collaborators() {
  const { project: projectId } = useLocalSearchParams<{ project?: string }>();
  const { openSheet } = useApp();
  const project = projects.find((p) => p.id === projectId) ?? projects[0];
  const collabs = collaboratorsFor(project);
  const hasPending = project.id === 'p1';

  return (
    <Screen topPad={12}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 6 }}>
        <BackButton />
        <Text weight={800} size={22} color={colors.textPrimary} ls={-0.4}>
          Collaborators
        </Text>
      </View>
      <Text weight={500} size={14} color={colors.textFaint} style={{ marginBottom: 22, paddingLeft: 50 }}>
        {project.name}
      </Text>

      <GroupLabel>Owner</GroupLabel>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: 15, padding: 14, marginBottom: 22 }}>
        <LinearGradient colors={gradients.primaryAvatar} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' }}>
          <Text weight={800} size={14} color="#fff">
            {user.initials}
          </Text>
        </LinearGradient>
        <View style={{ flex: 1 }}>
          <Text weight={700} size={15} color={colors.textPrimary}>
            {user.name} (You)
          </Text>
          <Text weight={500} size={12} color={colors.textFaint}>
            {user.email}
          </Text>
        </View>
        <Badge label="Owner" fg={colors.primaryDeep} bg={colors.primaryTint} style={{ paddingHorizontal: 10, paddingVertical: 5 }} />
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <Text weight={700} size={12} color={colors.textLabel} uppercase ls={0.7}>
          Collaborators
        </Text>
        <Text weight={600} size={12} color={colors.textPlaceholder}>
          {collabs.length} member{collabs.length === 1 ? '' : 's'}
        </Text>
      </View>

      {collabs.length === 0 ? (
        <View style={{ alignItems: 'center', paddingVertical: 36, paddingHorizontal: 20, gap: 14, backgroundColor: colors.surfaceMuted, borderWidth: 1, borderColor: colors.borderDashed, borderStyle: 'dashed', borderRadius: 16, marginBottom: 20 }}>
          <View style={{ width: 64, height: 64, borderRadius: 18, backgroundColor: '#EFF0FB', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="userPlus" size={30} color={colors.primary} strokeWidth={1.6} />
          </View>
          <Text weight={500} size={14} lh={21} color={colors.textMuted} center style={{ maxWidth: 230 }}>
            No collaborators yet. This project is private until you invite someone.
          </Text>
        </View>
      ) : (
        <View style={{ gap: 10, marginBottom: 22 }}>
          {collabs.map((c) => (
            <View key={c.initials} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: 15, padding: 13 }}>
              <View style={{ width: 42, height: 42, borderRadius: 21, backgroundColor: c.color, alignItems: 'center', justifyContent: 'center' }}>
                <Text weight={700} size={13} color="#fff">
                  {c.initials}
                </Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text weight={700} size={14} color={colors.textPrimary}>
                  {c.name}
                </Text>
                <Text weight={500} size={12} color={colors.textFaint}>
                  {c.email}
                </Text>
              </View>
              <Tap style={{ flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: colors.surfaceSunken, paddingHorizontal: 11, paddingVertical: 6, borderRadius: 9 }}>
                <Text weight={600} size={12} color={colors.textMuted}>
                  {c.role}
                </Text>
                <Icon name="chevronDown" size={14} color={colors.textFaint} strokeWidth={2} />
              </Tap>
            </View>
          ))}
        </View>
      )}

      {hasPending ? (
        <>
          <GroupLabel>Pending invites</GroupLabel>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.amberNoteBg, borderWidth: 1, borderColor: colors.amberNoteBorder, borderRadius: 15, padding: 13, marginBottom: 22 }}>
            <View style={{ width: 42, height: 42, borderRadius: 21, backgroundColor: colors.surfaceSunken, alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="mail" size={20} color={colors.amberDeep} strokeWidth={1.9} />
            </View>
            <View style={{ flex: 1 }}>
              <Text weight={700} size={13} color={colors.textPrimary}>
                jordan@example.com
              </Text>
              <Text weight={500} size={12} color={colors.amberDeep}>
                Invite pending · Editor
              </Text>
            </View>
          </View>
        </>
      ) : null}

      <Button label="Invite Collaborator" height={53} radius={15} onPress={() => openSheet('quickAdd')} />
    </Screen>
  );
}
