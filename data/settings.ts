import { IconName } from '../components/Icon';
import { colors } from '../theme/colors';

export interface SettingRow {
  icon: IconName;
  iconColor: string;
  iconBg: string;
  label: string;
  value?: string;
  danger?: boolean;
}

export interface SettingSection {
  label: string;
  rows: SettingRow[];
}

export const settingsSections: SettingSection[] = [
  {
    label: 'Account',
    rows: [
      { icon: 'user', iconColor: colors.primary, iconBg: colors.primaryTint, label: 'Name', value: 'Alex Rivera' },
      { icon: 'mail', iconColor: colors.blue, iconBg: colors.blueTint, label: 'Email', value: 'alex@example.com' },
      { icon: 'camera', iconColor: colors.teal, iconBg: colors.tealTint, label: 'Profile photo' },
    ],
  },
  {
    label: 'Preferences',
    rows: [
      { icon: 'moon', iconColor: colors.violet, iconBg: colors.violetTint, label: 'Theme', value: 'Light' },
      { icon: 'bell', iconColor: colors.amber, iconBg: colors.amberTint, label: 'Notifications', value: 'On' },
      { icon: 'columns', iconColor: colors.primary, iconBg: colors.primaryTint, label: 'Default project view', value: 'Cards' },
      { icon: 'clock', iconColor: colors.blue, iconBg: colors.blueTint, label: 'Time format', value: '12-hour' },
    ],
  },
  {
    label: 'Workspace',
    rows: [
      { icon: 'folder', iconColor: colors.teal, iconBg: colors.tealTint, label: 'Manage projects', value: '6' },
      { icon: 'users', iconColor: colors.rose, iconBg: colors.roseTint, label: 'Manage collaborators', value: '3' },
      { icon: 'grid', iconColor: colors.amber, iconBg: colors.amberTint, label: 'Plugin preferences', value: '1 active' },
    ],
  },
  {
    label: 'Danger zone',
    rows: [{ icon: 'trash', iconColor: colors.danger, iconBg: colors.dangerTint, label: 'Delete account', danger: true }],
  },
];
