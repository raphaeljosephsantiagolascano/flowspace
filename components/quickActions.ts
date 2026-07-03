import { IconName } from './Icon';
import { colors } from '../theme/colors';
import { SheetKind } from '../data/store';

export interface QuickAction {
  label: string;
  bg: string;
  iconName: IconName;
  iconColor: string;
  sheet: Exclude<SheetKind, null>;
}

export const quickActions: QuickAction[] = [
  { label: 'New Task', bg: colors.primaryTint, iconName: 'tasks', iconColor: colors.primary, sheet: 'createTask' },
  { label: 'New Project', bg: colors.tealTint, iconName: 'folder', iconColor: colors.teal, sheet: 'createProject' },
  { label: 'New Note', bg: colors.amberTint, iconName: 'note', iconColor: colors.amber, sheet: 'createNote' },
  { label: 'Add Event', bg: colors.blueTint, iconName: 'calendar', iconColor: colors.blue, sheet: 'addEvent' },
];
