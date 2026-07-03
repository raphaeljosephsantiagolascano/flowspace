import React, { useState } from 'react';
import { View, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Text } from '../../components/Text';
import { Tap } from '../../components/Tap';
import { Icon } from '../../components/Icon';
import { Screen } from '../../components/Screen';
import { Card, SectionHeader, IconButton } from '../../components/ui';
import { AvatarMenu } from '../../components/AvatarMenu';
import { TaskRow } from '../../components/cards';
import { taskVM } from '../../components/vm';
import { quickActions } from '../../components/quickActions';
import { colors, gradients } from '../../theme/colors';
import { shadows } from '../../theme/shadows';
import { useApp } from '../../data/store';
import { projects, tasks, notes, today, user } from '../../data/mock';

export default function Home() {
  const router = useRouter();
  const { openSheet, isDone, toggleDone } = useApp();
  const [menu, setMenu] = useState(false);

  const todayTasks = tasks.filter((t) => t.bucket === 'today').slice(0, 3);
  const activeProjects = projects.filter((p) => p.status === 'Active').slice(0, 3);
  const recentNotes = notes.slice(0, 4);

  return (
    <>
      <Screen topPad={10} bottomPad={30}>
        {/* Header */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 22 }}>
          <View>
            <Text weight={600} size={13} color={colors.textFaint} style={{ marginBottom: 4 }}>
              {today.dateLine}
            </Text>
            <Text weight={800} size={24} lh={28} color={colors.textPrimary} ls={-0.5}>
              {today.greeting}
            </Text>
          </View>
          <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
            <IconButton name="bell" size={42} radius={13} color={colors.textSecondary} iconSize={20} strokeWidth={1.8}>
              <View>
                <Icon name="bell" size={20} color={colors.textSecondary} strokeWidth={1.8} />
                <View style={{ position: 'absolute', top: -2, right: -1, width: 8, height: 8, borderRadius: 4, backgroundColor: colors.danger, borderWidth: 2, borderColor: colors.surface }} />
              </View>
            </IconButton>
            <Tap onPress={() => setMenu(true)}>
              <LinearGradient colors={gradients.primaryAvatar} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ width: 42, height: 42, borderRadius: 13, alignItems: 'center', justifyContent: 'center' }}>
                <Text weight={800} size={15} color="#fff">
                  {user.initials}
                </Text>
              </LinearGradient>
            </Tap>
          </View>
        </View>

        {/* Today's Overview */}
        <LinearGradient colors={gradients.overviewCard} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ borderRadius: 22, padding: 20, marginBottom: 16, overflow: 'hidden' }}>
          <View style={{ position: 'absolute', right: -30, top: -30, width: 130, height: 130, borderRadius: 65, backgroundColor: 'rgba(139,120,236,0.28)' }} />
          <Text weight={700} size={12} color="#B9B6E8" uppercase ls={0.6} style={{ marginBottom: 14 }}>
            Today's Overview
          </Text>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            {[
              { n: '4', l: 'Tasks due' },
              { n: '1', l: 'Event' },
              { n: '2', l: 'Projects' },
            ].map((s, idx) => (
              <React.Fragment key={s.l}>
                {idx > 0 ? <View style={{ width: 1, backgroundColor: 'rgba(255,255,255,0.14)' }} /> : null}
                <View style={{ flex: 1 }}>
                  <Text weight={800} size={26} color="#fff" style={{ lineHeight: 28 }}>
                    {s.n}
                  </Text>
                  <Text weight={600} size={12} color="#C7C4EC" style={{ marginTop: 3 }}>
                    {s.l}
                  </Text>
                </View>
              </React.Fragment>
            ))}
          </View>
        </LinearGradient>

        {/* Quick actions */}
        <View style={{ flexDirection: 'row', gap: 9, marginBottom: 24 }}>
          {quickActions.map((q) => (
            <Tap key={q.label} onPress={() => openSheet(q.sheet)} style={{ flex: 1, alignItems: 'center' }}>
              <View style={{ width: '100%', aspectRatio: 1, borderRadius: 16, backgroundColor: q.bg, alignItems: 'center', justifyContent: 'center' }}>
                <Icon name={q.iconName} size={22} color={q.iconColor} />
              </View>
              <View style={{ height: 16, marginTop: 8, justifyContent: 'center' }}>
                <Text weight={600} size={11} color={colors.textLabel} center numberOfLines={1}>
                  {q.label}
                </Text>
              </View>
            </Tap>
          ))}
        </View>

        {/* Due today */}
        <SectionHeader title="Due today" actionLabel="See all" onAction={() => router.push('/tasks')} />
        <View style={{ gap: 9, marginBottom: 24 }}>
          {todayTasks.map((t) => {
            const vm = taskVM(t, isDone(t));
            return <TaskRow key={t.id} task={vm} subtitle={t.project} onPress={() => router.push(`/task/${t.id}`)} onToggle={() => toggleDone(t.id)} />;
          })}
        </View>

        {/* Active projects */}
        <SectionHeader title="Active projects" actionLabel="See all" onAction={() => router.push('/projects')} />
        <View style={{ gap: 10, marginBottom: 24 }}>
          {activeProjects.map((p) => (
            <Card key={p.id} radius={16} onPress={() => router.push(`/project/${p.id}`)}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 11, marginBottom: 12 }}>
                <View style={{ width: 38, height: 38, borderRadius: 11, backgroundColor: p.tintBg, alignItems: 'center', justifyContent: 'center' }}>
                  <Text size={19}>{p.emoji}</Text>
                </View>
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text weight={700} size={14} color={colors.textPrimary} numberOfLines={1}>
                    {p.name}
                  </Text>
                  <Text weight={500} size={12} color={colors.textFaint} style={{ marginTop: 1 }}>
                    {p.done}/{p.tasks} tasks · Due {p.due}
                  </Text>
                </View>
                <Text weight={800} size={14} color={p.color}>
                  {p.progress}%
                </Text>
              </View>
              <View style={{ height: 7, borderRadius: 99, backgroundColor: colors.surfaceSunken, overflow: 'hidden' }}>
                <View style={{ height: '100%', borderRadius: 99, backgroundColor: p.color, width: `${p.progress}%` }} />
              </View>
            </Card>
          ))}
        </View>

        {/* Recent notes */}
        <SectionHeader title="Recent notes" actionLabel="See all" onAction={() => router.push('/notes')} />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginHorizontal: -20 }} contentContainerStyle={{ gap: 11, paddingHorizontal: 20, paddingBottom: 4 }}>
          {recentNotes.map((n) => (
            <Card key={n.id} radius={15} onPress={() => router.push('/notes')} style={{ width: 158, padding: 14 }}>
              <View style={{ width: 24, height: 24, borderRadius: 7, backgroundColor: n.tintBg, marginBottom: 9 }} />
              <Text weight={700} size={13} color={colors.textPrimary} style={{ marginBottom: 5 }}>
                {n.title}
              </Text>
              <Text weight={500} size={11} lh={16} color={colors.textFaint} numberOfLines={2}>
                {n.preview}
              </Text>
            </Card>
          ))}
        </ScrollView>
      </Screen>

      <AvatarMenu visible={menu} onClose={() => setMenu(false)} />
    </>
  );
}
