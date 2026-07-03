import React from 'react';
import { View } from 'react-native';
import { Text } from './Text';
import { Tap } from './Tap';
import { Icon } from './Icon';
import { Card, Badge, ProgressBar, AvatarGroup, Checkbox } from './ui';
import { colors, statusStyle } from '../theme/colors';
import { Project, Note, FileLink, CalEvent, Plugin } from '../data/mock';
import { TaskVM } from './vm';
import { pluginStatusStyle } from '../theme/colors';

/* ---------------- ProjectCard ---------------- */
export function ProjectCard({ project, onPress }: { project: Project; onPress: () => void }) {
  const [statusFg, statusBg] = statusStyle[project.status];
  const sharedFg = project.shared ? colors.primaryDeep : '#7A8089';
  const sharedBg = project.shared ? colors.primaryTint : '#EEEDE9';
  return (
    <Card radius={18} onPress={onPress} style={{ padding: 16 }} elevation="card">
      <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12, marginBottom: 13 }}>
        <View style={{ width: 44, height: 44, borderRadius: 13, backgroundColor: project.tintBg, alignItems: 'center', justifyContent: 'center' }}>
          <Text size={22}>{project.emoji}</Text>
        </View>
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text weight={700} size={15} color={colors.textPrimary} numberOfLines={1} style={{ marginBottom: 3 }}>
            {project.name}
          </Text>
          <Text weight={500} size={12.5} lh={18} color={colors.textFaint} numberOfLines={2}>
            {project.desc}
          </Text>
        </View>
        <Badge label={project.status} fg={statusFg} bg={statusBg} />
      </View>

      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <Text weight={600} size={12} color={colors.textMuted}>
          Progress
        </Text>
        <Text weight={800} size={13} color={project.color}>
          {project.progress}%
        </Text>
      </View>
      <ProgressBar pct={project.progress} color={project.color} style={{ marginBottom: 14 }} />

      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
            <Icon name="tasks" size={14} color={colors.textFaint} strokeWidth={2} />
            <Text weight={600} size={12} color={colors.textMuted}>
              {project.done}/{project.tasks}
            </Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
            <Icon name="clock" size={14} color={colors.textFaint} strokeWidth={2} />
            <Text weight={600} size={12} color={colors.textMuted}>
              {project.due}
            </Text>
          </View>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          {project.avatars.length > 0 ? <AvatarGroup avatars={project.avatars.slice(0, 2)} /> : null}
          <Badge label={project.shared ? 'Shared' : 'Private'} fg={sharedFg} bg={sharedBg} size={9} style={{ paddingHorizontal: 8, paddingVertical: 4 }} />
        </View>
      </View>
    </Card>
  );
}

/* ---------------- TaskCard (list) ---------------- */
export function TaskCard({ task, onPress, onToggle }: { task: TaskVM; onPress: () => void; onToggle: () => void }) {
  return (
    <Card radius={15} onPress={onPress} style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12, padding: 14 }}>
      <View style={{ marginTop: 1 }}>
        <Checkbox done={task.done} size={23} radius={8} onPress={onToggle} />
      </View>
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text
          weight={600}
          size={14.5}
          color={task.titleColor}
          style={{ marginBottom: 6, textDecorationLine: task.strike ? 'line-through' : 'none' }}
        >
          {task.title}
        </Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
            <View style={{ width: 8, height: 8, borderRadius: 3, backgroundColor: task.projColor }} />
            <Text weight={600} size={11.5} color={colors.textLabel}>
              {task.project}
            </Text>
          </View>
          <Text weight={600} size={11} color={task.dueFg}>
            {task.dueLabel}
          </Text>
        </View>
      </View>
      <View style={{ alignItems: 'flex-end', gap: 6 }}>
        <Badge label={task.priority} fg={task.prFg} bg={task.prBg} size={10} style={{ paddingHorizontal: 8, paddingVertical: 4, borderRadius: 7 }} />
        <Badge label={task.status} fg={task.stFg} bg={task.stBg} size={10} style={{ paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 }} />
      </View>
    </Card>
  );
}

/* ---------------- Compact task row (home / project detail) ---------------- */
export function TaskRow({ task, subtitle, onPress, onToggle }: { task: TaskVM; subtitle: string; onPress: () => void; onToggle: () => void }) {
  return (
    <Card radius={15} onPress={onPress} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 13 }}>
      <Checkbox done={task.done} size={22} radius={7} onPress={onToggle} />
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text
          weight={600}
          size={14}
          color={task.titleColor}
          numberOfLines={1}
          style={{ textDecorationLine: task.strike ? 'line-through' : 'none' }}
        >
          {task.title}
        </Text>
        <Text weight={500} size={12} color={colors.textFaint} style={{ marginTop: 2 }}>
          {subtitle}
        </Text>
      </View>
      <Badge label={task.priority} fg={task.prFg} bg={task.prBg} size={10} style={{ paddingHorizontal: 8, paddingVertical: 4, borderRadius: 7 }} />
    </Card>
  );
}

/* ---------------- NoteCard ---------------- */
export function NoteCard({ note, onPress }: { note: Note; onPress?: () => void }) {
  return (
    <Card radius={16} onPress={onPress} style={{ padding: 16 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 9 }}>
          <View style={{ width: 28, height: 28, borderRadius: 9, backgroundColor: note.tintBg, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="note" size={15} color={colors.textLabel} strokeWidth={1.9} />
          </View>
          <Text weight={700} size={15} color={colors.textPrimary}>
            {note.title}
          </Text>
        </View>
        <Text weight={600} size={11} color={colors.textPlaceholder}>
          {note.updated}
        </Text>
      </View>
      <Text weight={500} size={13} lh={20} color={colors.textMuted} numberOfLines={2} style={{ marginBottom: 12 }}>
        {note.preview}
      </Text>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
        <Badge label={note.project} fg={colors.textLabel} bg={colors.surfaceSunken} size={11} style={{ paddingHorizontal: 9, paddingVertical: 4, borderRadius: 7 }} />
        {note.tags.map((t) => (
          <Badge key={t} label={`#${t}`} fg={colors.primary} bg={colors.primaryTint} size={11} style={{ paddingHorizontal: 9, paddingVertical: 4, borderRadius: 7 }} />
        ))}
      </View>
    </Card>
  );
}

/* ---------------- FileCard ---------------- */
export function FileCard({ file, onPress }: { file: FileLink; onPress?: () => void }) {
  return (
    <Card radius={15} onPress={onPress} style={{ flexDirection: 'row', alignItems: 'center', gap: 13, padding: 14 }}>
      <View style={{ width: 44, height: 44, borderRadius: 12, backgroundColor: file.color, alignItems: 'center', justifyContent: 'center' }}>
        <Text weight={800} size={11} color="#fff">
          {file.glyph}
        </Text>
      </View>
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text weight={700} size={14} color={colors.textPrimary} style={{ marginBottom: 3 }}>
          {file.title}
        </Text>
        <Text weight={500} size={12} color={colors.textFaint}>
          {file.type} · {file.project} · {file.added}
        </Text>
      </View>
      <View style={{ width: 34, height: 34, borderRadius: 10, backgroundColor: colors.surfaceMuted, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name="externalLink" size={17} color={colors.textMuted} strokeWidth={2} />
      </View>
    </Card>
  );
}

/* ---------------- EventCard (calendar) ---------------- */
export function EventCard({ event, onPress }: { event: CalEvent; onPress: () => void }) {
  return (
    <Card radius={15} onPress={onPress} style={{ flexDirection: 'row', gap: 13, padding: 14 }}>
      <View style={{ width: 52, alignItems: 'center', borderRightWidth: 1, borderRightColor: colors.surfaceSunken, paddingRight: 12 }}>
        <Text weight={800} size={18} color={colors.textPrimary} style={{ lineHeight: 18 }}>
          {event.day}
        </Text>
        <Text weight={600} size={11} color={colors.textFaint} style={{ marginTop: 2 }}>
          {event.mon}
        </Text>
      </View>
      <View style={{ flex: 1, minWidth: 0 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7, marginBottom: 5 }}>
          <View style={{ width: 8, height: 8, borderRadius: 3, backgroundColor: event.typeColor }} />
          <Text weight={700} size={10} color={event.typeColor} uppercase ls={0.4}>
            {event.type}
          </Text>
        </View>
        <Text weight={700} size={14} color={colors.textPrimary} style={{ marginBottom: 4 }}>
          {event.title}
        </Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <Text weight={600} size={12} color={colors.textMuted}>
            {event.time}
          </Text>
          <Text weight={500} size={12} color={colors.textFaint}>
            {event.project}
          </Text>
        </View>
      </View>
    </Card>
  );
}

/* ---------------- PluginCard ---------------- */
export function PluginCard({ plugin, onPress }: { plugin: Plugin; onPress: () => void }) {
  const [statusFg, statusBg] = pluginStatusStyle[plugin.status];
  return (
    <Card radius={16} onPress={onPress} style={{ flexDirection: 'row', alignItems: 'center', gap: 13, padding: 14 }}>
      <View style={{ width: 44, height: 44, borderRadius: 13, backgroundColor: plugin.iconBg, alignItems: 'center', justifyContent: 'center' }}>
        <Text weight={800} size={15} color={plugin.iconFg}>
          {plugin.glyph}
        </Text>
      </View>
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text weight={700} size={14} color={colors.textPrimary} style={{ marginBottom: 3 }}>
          {plugin.name}
        </Text>
        <Text weight={500} size={12} lh={17} color={colors.textFaint} numberOfLines={1}>
          {plugin.desc}
        </Text>
      </View>
      <Badge label={plugin.status} fg={statusFg} bg={statusBg} size={10} style={{ paddingHorizontal: 10, paddingVertical: 5 }} />
    </Card>
  );
}
