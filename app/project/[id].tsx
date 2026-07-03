import React, { useState } from 'react';
import { View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScrollView } from 'react-native';
import { Text } from '../../components/Text';
import { Tap } from '../../components/Tap';
import { Icon, IconName } from '../../components/Icon';
import { Card, Badge, IconButton, GroupLabel, EmptyState } from '../../components/ui';
import { BackButton } from '../../components/BackButton';
import { TaskRow, NoteCard, FileCard, EventCard } from '../../components/cards';
import { Button } from '../../components/Button';
import { taskVM } from '../../components/vm';
import { colors } from '../../theme/colors';
import { useApp } from '../../data/store';
import { projects, tasks, notes, files, events, collaboratorsFor } from '../../data/mock';

const TABS = ['Overview', 'Tasks', 'Notes', 'Files', 'Meetings', 'Collaborators'];

export default function ProjectDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { openSheet, isDone, toggleDone } = useApp();
  const [tab, setTab] = useState('Overview');

  const project = projects.find((p) => p.id === id) ?? projects[0];
  const projTasks = tasks.filter((t) => t.project === project.name);
  const projNotes = notes.filter((n) => n.project === project.name);
  const projFiles = files.filter((f) => f.project === project.name);
  const projMeetings = events.filter((e) => e.project === project.name);
  const collabs = collaboratorsFor(project);

  const actions: { label: string; bg: string; icon: IconName; color: string; onPress: () => void }[] = [
    { label: 'Add Task', bg: colors.primaryTint, icon: 'tasks', color: colors.primary, onPress: () => openSheet('createTask') },
    { label: 'Add Note', bg: colors.amberTint, icon: 'note', color: colors.amber, onPress: () => openSheet('createNote') },
    { label: 'Schedule', bg: colors.blueTint, icon: 'calendar', color: colors.blue, onPress: () => openSheet('addEvent') },
    { label: 'Invite', bg: colors.tealTint, icon: 'userPlus', color: colors.teal, onPress: () => router.push(`/collaborators?project=${project.id}`) },
  ];

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.canvas }} contentContainerStyle={{ paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
      {/* Tinted header */}
      <View style={{ backgroundColor: project.tintBg, paddingTop: insets.top + 12, paddingHorizontal: 20, paddingBottom: 20 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <BackButton to="/projects" bg="rgba(255,255,255,0.7)" border={null} color={colors.textBody} />
          <IconButton size={38} radius={12} bg="rgba(255,255,255,0.7)" border={null}>
            <Icon name="moreH" size={20} color={colors.textBody} />
          </IconButton>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 13, marginBottom: 12 }}>
          <View style={{ width: 52, height: 52, borderRadius: 15, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' }}>
            <Text size={26}>{project.emoji}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text weight={700} size={10} color={project.color} uppercase ls={0.5}>
              {project.category}
            </Text>
            <Text weight={800} size={22} color={colors.textPrimary} ls={-0.4} style={{ marginTop: 2 }}>
              {project.name}
            </Text>
          </View>
        </View>
        <Text weight={500} size={14} lh={21} color="#5A5A52" style={{ marginBottom: 16 }}>
          {project.desc}
        </Text>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
          <Text weight={600} size={12} color={colors.textMuted}>
            {project.progress}% complete
          </Text>
          <Text weight={600} size={12} color={colors.textMuted}>
            {project.done}/{project.tasks} tasks
          </Text>
        </View>
        <View style={{ height: 8, borderRadius: 99, backgroundColor: 'rgba(255,255,255,0.6)', overflow: 'hidden' }}>
          <View style={{ height: '100%', borderRadius: 99, backgroundColor: project.color, width: `${project.progress}%` }} />
        </View>
      </View>

      {/* Tabs */}
      <View style={{ backgroundColor: colors.surface, borderBottomWidth: 1, borderBottomColor: colors.border }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingHorizontal: 20, paddingVertical: 14 }}>
          {TABS.map((t) => {
            const active = tab === t;
            return (
              <Tap key={t} onPress={() => setTab(t)} style={{ paddingHorizontal: 14, paddingVertical: 7, borderRadius: 11, backgroundColor: active ? colors.primaryTint : colors.surfaceChip }}>
                <Text weight={600} size={13} color={active ? colors.primary : colors.textLabel}>
                  {t}
                </Text>
              </Tap>
            );
          })}
        </ScrollView>
      </View>

      <View style={{ paddingHorizontal: 20, paddingTop: 18 }}>
        {tab === 'Overview' ? (
          <>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 11, marginBottom: 18 }}>
              {[
                { v: `${project.done}/${project.tasks}`, l: 'Tasks done', c: colors.textPrimary, s: 22 },
                { v: `${project.progress}%`, l: 'Progress', c: project.color, s: 22 },
                { v: project.due, l: 'Deadline', c: colors.textPrimary, s: 18 },
                { v: String(project.collab), l: 'Collaborators', c: colors.textPrimary, s: 22 },
              ].map((st) => (
                <Card key={st.l} radius={15} elevation="none" style={{ width: '47.7%', padding: 15 }}>
                  <Text weight={800} size={st.s} color={st.c}>
                    {st.v}
                  </Text>
                  <Text weight={600} size={12} color={colors.textFaint} style={{ marginTop: 3 }}>
                    {st.l}
                  </Text>
                </Card>
              ))}
            </View>

            <GroupLabel>Quick actions</GroupLabel>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 20 }}>
              {actions.map((a) => (
                <Tap key={a.label} onPress={a.onPress} style={{ width: '47.8%', flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: 14, padding: 13 }}>
                  <View style={{ width: 34, height: 34, borderRadius: 10, backgroundColor: a.bg, alignItems: 'center', justifyContent: 'center' }}>
                    <Icon name={a.icon} size={19} color={a.color} />
                  </View>
                  <Text weight={700} size={13} color={colors.textPrimary} numberOfLines={1} style={{ flexShrink: 1 }}>
                    {a.label}
                  </Text>
                </Tap>
              ))}
            </View>

            {!project.shared ? (
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.surfaceMuted, borderWidth: 1, borderColor: colors.borderDashed, borderStyle: 'dashed', borderRadius: 15, padding: 16 }}>
                <Icon name="lock" size={22} color={colors.textFaint} strokeWidth={1.8} />
                <Text weight={500} size={13} lh={20} color={colors.textMuted} style={{ flex: 1 }}>
                  This project is private. Invite collaborators anytime.
                </Text>
              </View>
            ) : null}
          </>
        ) : null}

        {tab === 'Tasks' ? (
          <View style={{ gap: 10 }}>
            {projTasks.map((t) => {
              const vm = taskVM(t, isDone(t));
              return <TaskRow key={t.id} task={vm} subtitle={t.dueLabel} onPress={() => router.push(`/task/${t.id}`)} onToggle={() => toggleDone(t.id)} />;
            })}
            {projTasks.length === 0 ? <EmptyState icon="tasks" message="No tasks in this project yet." padding={40} /> : null}
          </View>
        ) : null}

        {tab === 'Notes' ? (
          <View style={{ gap: 10 }}>
            {projNotes.map((n) => (
              <NoteCard key={n.id} note={n} onPress={() => router.push('/notes')} />
            ))}
            {projNotes.length === 0 ? <EmptyState icon="note" message="No notes linked to this project." padding={40} /> : null}
          </View>
        ) : null}

        {tab === 'Files' ? (
          <View style={{ gap: 10 }}>
            {projFiles.map((f) => (
              <FileCard key={f.id} file={f} />
            ))}
            {projFiles.length === 0 ? <EmptyState icon="file" message="No files linked to this project." padding={40} /> : null}
          </View>
        ) : null}

        {tab === 'Meetings' ? (
          <View style={{ gap: 10 }}>
            {projMeetings.map((e) => (
              <EventCard key={e.id} event={e} onPress={() => router.push(`/meeting/${e.id}`)} />
            ))}
            {projMeetings.length === 0 ? <EmptyState icon="calendarEvent" message="No meetings scheduled yet." padding={40} /> : null}
          </View>
        ) : null}

        {tab === 'Collaborators' ? (
          !project.shared ? (
            <View style={{ alignItems: 'center', paddingVertical: 40, paddingHorizontal: 20, gap: 14 }}>
              <View style={{ width: 72, height: 72, borderRadius: 20, backgroundColor: colors.surfaceSunken, alignItems: 'center', justifyContent: 'center' }}>
                <Icon name="lock" size={34} color={colors.textFaint} strokeWidth={1.6} />
              </View>
              <Text weight={500} size={14} lh={21} color={colors.textMuted} center style={{ maxWidth: 240 }}>
                No collaborators yet. This project is private until you invite someone.
              </Text>
              <Button label="Invite Collaborator" fullWidth={false} height={44} radius={13} fontSize={14} onPress={() => router.push(`/collaborators?project=${project.id}`)} style={{ paddingHorizontal: 20 }} />
            </View>
          ) : (
            <View style={{ gap: 10 }}>
              {collabs.map((c) => (
                <View key={c.initials} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: 14, padding: 13 }}>
                  <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: c.color, alignItems: 'center', justifyContent: 'center' }}>
                    <Text weight={700} size={13} color="#fff">
                      {c.initials}
                    </Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text weight={700} size={14} color={colors.textPrimary}>
                      {c.name}
                    </Text>
                    <Text weight={500} size={12} color={colors.textFaint}>
                      {c.role}
                    </Text>
                  </View>
                  <Badge label={c.status} fg={colors.tealDeep} bg={colors.tealTint} size={10} style={{ paddingHorizontal: 9, paddingVertical: 4, borderRadius: 7 }} />
                </View>
              ))}
              <Tap onPress={() => router.push(`/collaborators?project=${project.id}`)} style={{ height: 46, borderWidth: 1, borderColor: '#C9C7C0', borderStyle: 'dashed', borderRadius: 13, alignItems: 'center', justifyContent: 'center', marginTop: 4 }}>
                <Text weight={700} size={14} color={colors.primary}>
                  + Invite Collaborator
                </Text>
              </Tap>
            </View>
          )
        ) : null}
      </View>
    </ScrollView>
  );
}
