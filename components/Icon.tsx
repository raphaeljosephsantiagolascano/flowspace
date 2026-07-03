import React from 'react';
import Svg, { Path, Circle, Rect, G } from 'react-native-svg';
import { colors } from '../theme/colors';

export type IconName =
  | 'home'
  | 'folder'
  | 'tasks'
  | 'calendar'
  | 'grid'
  | 'note'
  | 'file'
  | 'users'
  | 'gear'
  | 'user'
  | 'logout'
  | 'bell'
  | 'chevronLeft'
  | 'chevronDown'
  | 'plus'
  | 'check'
  | 'clock'
  | 'externalLink'
  | 'lock'
  | 'search'
  | 'calendarEvent'
  | 'video'
  | 'info'
  | 'userPlus'
  | 'mail'
  | 'trash'
  | 'edit'
  | 'moreH'
  | 'moon'
  | 'camera'
  | 'columns'
  | 'sparkle'
  | 'linkIcon';

interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
  strokeWidth?: number;
}

type Renderer = (c: string, sw: number) => React.ReactNode;

const stroke = (paths: string[]): Renderer => (c, sw) => (
  <>
    {paths.map((d, i) => (
      <Path
        key={i}
        d={d}
        stroke={c}
        strokeWidth={sw}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    ))}
  </>
);

const icons: Record<IconName, Renderer> = {
  home: stroke(['M3 10.5L12 3l9 7.5', 'M5 9.5V21h14V9.5', 'M9.5 21v-6h5v6']),
  folder: stroke(['M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z']),
  tasks: stroke([
    'M9 11l3 3L22 4',
    'M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11',
  ]),
  calendar: stroke(['M8 2v4M16 2v4', 'M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z', 'M3 11h18']),
  grid: stroke(['M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z']),
  columns: stroke(['M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z']),
  note: stroke(['M4 4a2 2 0 0 1 2-2h8l6 6v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z', 'M14 2v6h6']),
  file: stroke(['M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z', 'M13 2v7h7']),
  users: stroke([
    'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2',
    'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8',
    'M23 21v-2a4 4 0 0 0-3-3.87',
    'M16 3.13a4 4 0 0 1 0 7.75',
  ]),
  gear: stroke([
    'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6',
    'M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-2.82 1.17V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15H4.5a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 6 9.4a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 11 4.6V4.5a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 2.82 1.17l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 11h.1a2 2 0 0 1 0 4z',
  ]),
  user: stroke(['M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2', 'M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8']),
  logout: stroke(['M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4', 'M16 17l5-5-5-5', 'M21 12H9']),
  bell: stroke(['M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9', 'M13.7 21a2 2 0 0 1-3.4 0']),
  chevronLeft: stroke(['M15 18l-6-6 6-6']),
  chevronDown: stroke(['M6 9l6 6 6-6']),
  plus: stroke(['M12 5v14M5 12h14']),
  check: stroke(['M20 6L9 17l-5-5']),
  clock: stroke(['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z', 'M12 6v6l4 2']),
  externalLink: stroke([
    'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6',
    'M15 3h6v6M10 14L21 3',
  ]),
  lock: (c, sw) => (
    <>
      <Rect x={3} y={11} width={18} height={11} rx={2} stroke={c} strokeWidth={sw} fill="none" />
      <Path d="M7 11V7a5 5 0 0 1 10 0v4" stroke={c} strokeWidth={sw} strokeLinecap="round" fill="none" />
    </>
  ),
  search: (c, sw) => (
    <>
      <Circle cx={11} cy={11} r={8} stroke={c} strokeWidth={sw} fill="none" />
      <Path d="M21 21l-4-4" stroke={c} strokeWidth={sw} strokeLinecap="round" fill="none" />
    </>
  ),
  calendarEvent: (c, sw) => (
    <>
      <Path d="M8 2v4M16 2v4" stroke={c} strokeWidth={sw} strokeLinecap="round" fill="none" />
      <Rect x={3} y={6} width={18} height={16} rx={2} stroke={c} strokeWidth={sw} fill="none" />
      <Path d="M3 11h18" stroke={c} strokeWidth={sw} fill="none" />
    </>
  ),
  video: (c, sw) => (
    <>
      <Path d="M15 10l4.5-2.5v9L15 14" stroke={c} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Rect x={2} y={6} width={13} height={12} rx={2} stroke={c} strokeWidth={sw} fill="none" />
    </>
  ),
  info: (c, sw) => (
    <>
      <Circle cx={12} cy={12} r={10} stroke={c} strokeWidth={sw} fill="none" />
      <Path d="M12 8v4M12 16h.01" stroke={c} strokeWidth={sw} strokeLinecap="round" fill="none" />
    </>
  ),
  userPlus: stroke([
    'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2',
    'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8',
    'M19 8v6M22 11h-6',
  ]),
  mail: (c, sw) => (
    <>
      <Rect x={2} y={4} width={20} height={16} rx={2} stroke={c} strokeWidth={sw} fill="none" />
      <Path d="M22 6l-10 7L2 6" stroke={c} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </>
  ),
  trash: stroke([
    'M3 6h18',
    'M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6',
    'M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2',
  ]),
  edit: stroke([
    'M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7',
    'M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4z',
  ]),
  moreH: (c) => (
    <G fill={c}>
      <Circle cx={5} cy={12} r={2} />
      <Circle cx={12} cy={12} r={2} />
      <Circle cx={19} cy={12} r={2} />
    </G>
  ),
  moon: stroke(['M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z']),
  camera: (c, sw) => (
    <>
      <Path
        d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"
        stroke={c}
        strokeWidth={sw}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <Circle cx={12} cy={13} r={4} stroke={c} strokeWidth={sw} fill="none" />
    </>
  ),
  sparkle: stroke(['M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z']),
  linkIcon: stroke([
    'M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1.5 1.5',
    'M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1.5-1.5',
  ]),
};

export function Icon({ name, size = 22, color = colors.textSecondary, strokeWidth = 1.9 }: IconProps) {
  const render = icons[name];
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {render(color, strokeWidth)}
    </Svg>
  );
}
