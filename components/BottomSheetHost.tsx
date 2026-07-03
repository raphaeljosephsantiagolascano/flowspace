import React, { useEffect, useRef } from 'react';
import { Animated, Modal, Pressable, View, ScrollView, Dimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text } from './Text';
import { Tap } from './Tap';
import { Icon } from './Icon';
import { Button } from './Button';
import { Input, TextArea, SelectRow, DisplayBox } from './Field';
import { colors } from '../theme/colors';
import { shadows } from '../theme/shadows';
import { useApp, SheetKind } from '../data/store';
import { quickActions } from './quickActions';

const CATEGORIES = ['Personal', 'Work', 'School', 'Business', 'Health', 'Finance', 'Travel', 'Content', 'Development', 'Home'];
const SWATCHES = ['#5B57E0', '#12A594', '#D98A2B', '#8B5CF6', '#3B9EDB', '#DE6E8C'];
const EVENT_TYPES = ['Meeting', 'Deadline', 'Focus Session', 'Reminder'];
const PRIORITIES: { label: string; fg: string; bg: string }[] = [
  { label: 'Low', fg: '#7A8089', bg: '#EEEDE9' },
  { label: 'Medium', fg: '#5B57E0', bg: '#EDECFB' },
  { label: 'High', fg: '#C77A1E', bg: '#FBF0E1' },
  { label: 'Urgent', fg: '#E5645E', bg: '#FCEBEA' },
];

const TITLES: Record<Exclude<SheetKind, null>, string> = {
  quickAdd: 'Create',
  createTask: 'New Task',
  createProject: 'New Project',
  createNote: 'New Note',
  addEvent: 'Add Event',
};

export function BottomSheetHost() {
  const { sheet, openSheet, closeSheet } = useApp();
  const insets = useSafeAreaInsets();
  const slide = useRef(new Animated.Value(0)).current;
  const [mounted, setMounted] = React.useState(false);

  useEffect(() => {
    if (sheet) {
      setMounted(true);
      Animated.timing(slide, { toValue: 1, duration: 260, useNativeDriver: true }).start();
    } else if (mounted) {
      Animated.timing(slide, { toValue: 0, duration: 200, useNativeDriver: true }).start(({ finished }) => {
        if (finished) setMounted(false);
      });
    }
  }, [sheet]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!mounted) return null;

  const H = Dimensions.get('window').height;
  const translateY = slide.interpolate({ inputRange: [0, 1], outputRange: [H * 0.9, 0] });
  const backdropOpacity = slide.interpolate({ inputRange: [0, 1], outputRange: [0, 1] });
  const kind = sheet;

  return (
    <Modal transparent visible statusBarTranslucent onRequestClose={closeSheet} animationType="none">
      <View style={{ flex: 1, justifyContent: 'flex-end' }}>
        <Animated.View style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(20,22,34,0.42)', opacity: backdropOpacity }}>
          <Pressable style={{ flex: 1 }} onPress={closeSheet} />
        </Animated.View>

        <Animated.View
          style={{
            transform: [{ translateY }],
            backgroundColor: colors.surface,
            borderTopLeftRadius: 26,
            borderTopRightRadius: 26,
            maxHeight: '86%',
            paddingBottom: insets.bottom + 12,
            ...shadows.sheet,
          }}
        >
          <View style={{ alignItems: 'center', paddingTop: 12, paddingBottom: 4 }}>
            <View style={{ width: 40, height: 5, borderRadius: 99, backgroundColor: colors.borderStrong }} />
          </View>
          <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingHorizontal: 22, paddingTop: 8, paddingBottom: 26 }}>
            {kind ? (
              <Text weight={800} size={19} color={colors.textPrimary} style={{ marginTop: 6, marginBottom: 18 }}>
                {TITLES[kind]}
              </Text>
            ) : null}

            {kind === 'quickAdd' ? <QuickAddBody onPick={(s) => openSheet(s)} /> : null}
            {kind === 'createTask' ? <CreateTaskBody onSave={closeSheet} /> : null}
            {kind === 'createProject' ? <CreateProjectBody onSave={closeSheet} /> : null}
            {kind === 'createNote' ? <CreateNoteBody onSave={closeSheet} /> : null}
            {kind === 'addEvent' ? <AddEventBody onSave={closeSheet} /> : null}
          </ScrollView>
        </Animated.View>
      </View>
    </Modal>
  );
}

function QuickAddBody({ onPick }: { onPick: (s: Exclude<SheetKind, null>) => void }) {
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 11 }}>
      {quickActions.map((q) => (
        <Tap
          key={q.label}
          onPress={() => onPick(q.sheet)}
          style={{
            width: '47.5%',
            flexDirection: 'row',
            alignItems: 'center',
            gap: 12,
            backgroundColor: colors.surfaceMuted,
            borderWidth: 1,
            borderColor: colors.border,
            borderRadius: 15,
            padding: 15,
          }}
        >
          <View style={{ width: 42, height: 42, borderRadius: 12, backgroundColor: q.bg, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name={q.iconName} size={20} color={q.iconColor} />
          </View>
          <Text weight={700} size={14} color={colors.textPrimary} numberOfLines={1} style={{ flexShrink: 1 }}>
            {q.label}
          </Text>
        </Tap>
      ))}
    </View>
  );
}

function Segmented({ options, initial = 0 }: { options: string[]; initial?: number }) {
  const [sel, setSel] = React.useState(initial);
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
      {options.map((o, i) => {
        const active = i === sel;
        return (
          <Tap
            key={o}
            onPress={() => setSel(i)}
            style={{
              paddingHorizontal: 13,
              paddingVertical: 8,
              borderRadius: 11,
              backgroundColor: active ? colors.primaryTint : colors.surfaceMuted,
              borderWidth: active ? 1.5 : 1,
              borderColor: active ? colors.primary : colors.borderStrong,
            }}
          >
            <Text weight={600} size={12.5} color={active ? colors.primary : colors.textMuted}>
              {o}
            </Text>
          </Tap>
        );
      })}
    </View>
  );
}

function PriorityPicker() {
  const [sel, setSel] = React.useState(1);
  return (
    <View style={{ gap: 8 }}>
      <Text weight={600} size={13} color={colors.textSecondary}>
        Priority
      </Text>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        {PRIORITIES.map((p, i) => {
          const active = i === sel;
          return (
            <Tap
              key={p.label}
              onPress={() => setSel(i)}
              style={{
                flex: 1,
                alignItems: 'center',
                paddingVertical: 10,
                borderRadius: 11,
                backgroundColor: p.bg,
                borderWidth: active ? 1.5 : 0,
                borderColor: active ? p.fg : 'transparent',
              }}
            >
              <Text weight={700} size={13} color={p.fg}>
                {p.label}
              </Text>
            </Tap>
          );
        })}
      </View>
    </View>
  );
}

function CreateTaskBody({ onSave }: { onSave: () => void }) {
  return (
    <View style={{ gap: 15 }}>
      <Input label="Task title" placeholder="e.g. Design upload screen" bg={colors.surfaceMuted} />
      <TextArea label="Description" placeholder="Add details…" rows={2} bg={colors.surfaceMuted} />
      <SelectRow label="Project" value="Portfolio Website" />
      <View style={{ flexDirection: 'row', gap: 12 }}>
        <DisplayBox label="Due date" value="Jul 4, 2026" />
      </View>
      <PriorityPicker />
      <Button label="Save Task" onPress={onSave} style={{ marginTop: 5 }} />
    </View>
  );
}

function CreateProjectBody({ onSave }: { onSave: () => void }) {
  const [cat, setCat] = React.useState('Development');
  const [swatch, setSwatch] = React.useState('#5B57E0');
  const [visibility, setVisibility] = React.useState<'Private' | 'Shared'>('Private');
  return (
    <View style={{ gap: 15 }}>
      <Input label="Project name" placeholder="e.g. Portfolio Website" bg={colors.surfaceMuted} />
      <TextArea label="Description" placeholder="What is this project about?" rows={2} bg={colors.surfaceMuted} />

      <View style={{ gap: 8 }}>
        <Text weight={600} size={13} color={colors.textSecondary}>
          Category
        </Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {CATEGORIES.map((c) => {
            const active = c === cat;
            return (
              <Tap
                key={c}
                onPress={() => setCat(c)}
                style={{
                  paddingHorizontal: 13,
                  paddingVertical: 8,
                  borderRadius: 11,
                  backgroundColor: active ? colors.primaryTint : colors.surfaceMuted,
                  borderWidth: active ? 1.5 : 1,
                  borderColor: active ? colors.primary : colors.borderStrong,
                }}
              >
                <Text weight={600} size={12.5} color={active ? colors.primary : colors.textMuted}>
                  {c}
                </Text>
              </Tap>
            );
          })}
        </View>
      </View>

      <View style={{ gap: 8 }}>
        <Text weight={600} size={13} color={colors.textSecondary}>
          Color tag
        </Text>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          {SWATCHES.map((s) => (
            <Tap key={s} onPress={() => setSwatch(s)} scale={0.9}>
              <View
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 10,
                  backgroundColor: s,
                  ...(s === swatch ? { borderWidth: 2, borderColor: '#fff', ...shadows.cardStrong } : null),
                }}
              />
            </Tap>
          ))}
        </View>
      </View>

      <View style={{ gap: 8 }}>
        <Text weight={600} size={13} color={colors.textSecondary}>
          Visibility
        </Text>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          {(['Private', 'Shared'] as const).map((v) => {
            const active = v === visibility;
            return (
              <Tap
                key={v}
                onPress={() => setVisibility(v)}
                style={{
                  flex: 1,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 9,
                  padding: 13,
                  borderRadius: 13,
                  backgroundColor: active ? colors.primaryTint : colors.surfaceMuted,
                  borderWidth: active ? 1.5 : 1,
                  borderColor: active ? colors.primary : colors.borderStrong,
                }}
              >
                <Icon name={v === 'Private' ? 'lock' : 'users'} size={18} color={active ? colors.primary : colors.textLabel} strokeWidth={2} />
                <Text weight={700} size={13} color={active ? colors.primary : colors.textLabel}>
                  {v}
                </Text>
              </Tap>
            );
          })}
        </View>
      </View>

      <Button label="Create Project" onPress={onSave} style={{ marginTop: 5 }} />
    </View>
  );
}

function CreateNoteBody({ onSave }: { onSave: () => void }) {
  return (
    <View style={{ gap: 15 }}>
      <Input label="Title" placeholder="Note title" bg={colors.surfaceMuted} />
      <TextArea label="Content" placeholder="Start writing…" rows={5} bg={colors.surfaceMuted} />
      <SelectRow label="Link to project (optional)" value="Personal" />
      <Button label="Save Note" onPress={onSave} style={{ marginTop: 5 }} />
    </View>
  );
}

function AddEventBody({ onSave }: { onSave: () => void }) {
  return (
    <View style={{ gap: 15 }}>
      <Input label="Event title" placeholder="e.g. Client meeting" bg={colors.surfaceMuted} />
      <View style={{ gap: 8 }}>
        <Text weight={600} size={13} color={colors.textSecondary}>
          Type
        </Text>
        <Segmented options={EVENT_TYPES} />
      </View>
      <View style={{ flexDirection: 'row', gap: 12 }}>
        <DisplayBox label="Date" value="Jul 4, 2026" />
        <DisplayBox label="Time" value="3:00 PM" />
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: colors.surfaceSunken, borderRadius: 13, padding: 13 }}>
        <Icon name="video" size={18} color={colors.textFaint} strokeWidth={1.8} />
        <Text weight={500} size={12.5} lh={17} color={colors.textLabel} style={{ flex: 1 }}>
          Connect Google Meet later to generate links automatically.
        </Text>
      </View>
      <Button label="Add Event" onPress={onSave} style={{ marginTop: 5 }} />
    </View>
  );
}
