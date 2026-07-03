/**
 * FlowSpace mock data — no backend. Mirrors the design prototype exactly.
 */

export interface Avatar {
  initials: string;
  color: string;
}

export type ProjectStatus = 'Planning' | 'Active' | 'Paused' | 'Completed';

export interface Project {
  id: string;
  name: string;
  emoji: string;
  desc: string;
  category: string;
  color: string;
  tintBg: string;
  status: ProjectStatus;
  progress: number;
  tasks: number;
  done: number;
  due: string;
  shared: boolean;
  collab: number;
  avatars: Avatar[];
}

export type TaskPriority = 'Low' | 'Medium' | 'High' | 'Urgent';
export type TaskStatus = 'To Do' | 'In Progress' | 'For Review' | 'Done';
export type TaskBucket = 'today' | 'upcoming' | 'overdue';

export interface Task {
  id: string;
  title: string;
  project: string;
  projColor: string;
  priority: TaskPriority;
  status: TaskStatus;
  bucket: TaskBucket;
  dueLabel: string;
  assignee: string | null;
  desc: string;
}

export interface Note {
  id: string;
  title: string;
  project: string;
  tintBg: string;
  preview: string;
  updated: string;
  tags: string[];
}

export interface FileLink {
  id: string;
  title: string;
  type: string;
  project: string;
  added: string;
  color: string;
  glyph: string;
}

export type EventType = 'Meeting' | 'Deadline' | 'Focus Session' | 'Reminder' | 'Personal';

export interface CalEvent {
  id: string;
  title: string;
  type: EventType;
  typeColor: string;
  day: string;
  mon: string;
  time: string;
  project: string;
  desc: string;
}

export type PluginStatus = 'Coming Soon' | 'Available Soon' | 'Connected' | 'Disabled';

export interface Plugin {
  id: string;
  name: string;
  desc: string;
  glyph: string;
  iconBg: string;
  iconFg: string;
  status: PluginStatus;
}

export interface PluginGroup {
  label: string;
  items: Plugin[];
}

export const user = {
  name: 'Alex Rivera',
  email: 'alex@example.com',
  initials: 'AR',
  joined: 'Joined Mar 2026',
};

export const projects: Project[] = [
  { id: 'p1', name: 'Portfolio Website', emoji: '🎨', desc: 'Personal portfolio to showcase design & code work.', category: 'Development', color: '#5B57E0', tintBg: '#EDECFB', status: 'Active', progress: 68, tasks: 12, done: 8, due: 'Jul 18', shared: true, collab: 3, avatars: [{ initials: 'SC', color: '#12A594' }, { initials: 'MI', color: '#DE8A2E' }] },
  { id: 'p2', name: 'Food Scanner App', emoji: '🥗', desc: 'Mobile app that scans food labels for nutrition.', category: 'Development', color: '#8B5CF6', tintBg: '#F0EAFB', status: 'Active', progress: 42, tasks: 9, done: 4, due: 'Aug 2', shared: true, collab: 2, avatars: [{ initials: 'SC', color: '#12A594' }] },
  { id: 'p3', name: 'Personal Budget Plan', emoji: '💰', desc: 'Track monthly spending and savings goals.', category: 'Finance', color: '#D98A2B', tintBg: '#FBF0E1', status: 'Active', progress: 85, tasks: 6, done: 5, due: 'Jul 9', shared: false, collab: 0, avatars: [] },
  { id: 'p4', name: 'Content Calendar', emoji: '📅', desc: 'Plan and schedule posts across channels.', category: 'Content', color: '#12A594', tintBg: '#E3F5F1', status: 'Planning', progress: 20, tasks: 5, done: 1, due: 'Jul 25', shared: true, collab: 2, avatars: [{ initials: 'MI', color: '#DE8A2E' }] },
  { id: 'p5', name: 'Travel Plan', emoji: '✈️', desc: 'Itinerary, bookings and packing for the Japan trip.', category: 'Travel', color: '#3B9EDB', tintBg: '#E4F1FA', status: 'Planning', progress: 10, tasks: 4, done: 0, due: 'Sep 1', shared: false, collab: 0, avatars: [] },
  { id: 'p6', name: 'Home Renovation', emoji: '🏡', desc: 'Kitchen remodel budget, contractors and timeline.', category: 'Home', color: '#DE6E8C', tintBg: '#FBE9EF', status: 'Paused', progress: 35, tasks: 7, done: 2, due: 'Oct 12', shared: true, collab: 1, avatars: [{ initials: 'JL', color: '#5B57E0' }] },
];

export const tasks: Task[] = [
  { id: 't1', title: 'Design upload screen', project: 'Portfolio Website', projColor: '#5B57E0', priority: 'High', status: 'In Progress', bucket: 'today', dueLabel: 'Today', assignee: null, desc: 'Design the file upload flow with drag-and-drop and progress states.' },
  { id: 't2', title: 'Prepare project documentation', project: 'Portfolio Website', projColor: '#5B57E0', priority: 'Medium', status: 'To Do', bucket: 'today', dueLabel: 'Today', assignee: null, desc: 'Write a short README covering setup and structure.' },
  { id: 't3', title: 'Review API prompt', project: 'Food Scanner App', projColor: '#8B5CF6', priority: 'Urgent', status: 'For Review', bucket: 'today', dueLabel: 'Today', assignee: 'Sam Chen', desc: 'Review the nutrition-parsing prompt and edge cases.' },
  { id: 't4', title: 'Fix dashboard layout', project: 'Portfolio Website', projColor: '#5B57E0', priority: 'High', status: 'To Do', bucket: 'today', dueLabel: 'Today', assignee: null, desc: 'Grid misaligns on tablet breakpoint — fix column gaps.' },
  { id: 't5', title: 'Schedule progress meeting', project: 'Content Calendar', projColor: '#12A594', priority: 'Low', status: 'To Do', bucket: 'upcoming', dueLabel: 'Tomorrow', assignee: null, desc: 'Find a 30-min slot for the weekly sync.' },
  { id: 't6', title: 'Update budget tracker', project: 'Personal Budget Plan', projColor: '#D98A2B', priority: 'Medium', status: 'In Progress', bucket: 'upcoming', dueLabel: 'Tomorrow', assignee: null, desc: 'Add June expenses and reconcile savings.' },
  { id: 't7', title: 'Create content outline', project: 'Content Calendar', projColor: '#12A594', priority: 'Medium', status: 'To Do', bucket: 'upcoming', dueLabel: 'Jul 20', assignee: 'Maya Idris', desc: 'Draft outline for the 8-post July series.' },
  { id: 't8', title: 'Book flights', project: 'Travel Plan', projColor: '#3B9EDB', priority: 'Low', status: 'To Do', bucket: 'overdue', dueLabel: 'Jun 30', assignee: null, desc: 'Compare fares and book the outbound flight.' },
];

export const notes: Note[] = [
  { id: 'n1', title: 'App feature ideas', project: 'Food Scanner App', tintBg: '#F0EAFB', preview: 'Add barcode fallback, offline mode, and a weekly nutrition summary card.', updated: '2h ago', tags: ['ideas', 'product'] },
  { id: 'n2', title: 'Meeting notes', project: 'Portfolio Website', tintBg: '#EDECFB', preview: 'Client wants a darker hero and a case-study section above the fold.', updated: '1d ago', tags: ['meeting'] },
  { id: 'n3', title: 'Research links', project: 'Travel Plan', tintBg: '#E4F1FA', preview: 'Ryokan options in Kyoto, JR pass pricing, and a Tokyo food map.', updated: '2d ago', tags: ['research'] },
  { id: 'n4', title: 'Weekly plan', project: 'Personal', tintBg: '#E3F5F1', preview: 'Mon: design review · Tue: budget · Wed: deep work · Fri: ship.', updated: '3d ago', tags: ['planning'] },
  { id: 'n5', title: 'Content ideas', project: 'Content Calendar', tintBg: '#FBF0E1', preview: '10 short-form hooks and 3 carousel concepts for the July series.', updated: '4d ago', tags: ['content'] },
];

export const files: FileLink[] = [
  { id: 'f1', title: 'Brand assets', type: 'Figma', project: 'Portfolio Website', added: 'Jul 1', color: '#DE6E8C', glyph: 'Fi' },
  { id: 'f2', title: 'API spec', type: 'PDF', project: 'Food Scanner App', added: 'Jun 28', color: '#E5645E', glyph: 'PDF' },
  { id: 'f3', title: 'Budget sheet', type: 'Google Drive', project: 'Personal Budget Plan', added: 'Jun 25', color: '#3B9EDB', glyph: 'Dr' },
  { id: 'f4', title: 'Repo', type: 'GitHub', project: 'Food Scanner App', added: 'Jun 20', color: '#2B2A46', glyph: 'Gh' },
  { id: 'f5', title: 'Research doc', type: 'Notion', project: 'Travel Plan', added: 'Jun 18', color: '#3A3A34', glyph: 'No' },
  { id: 'f6', title: 'Inspiration board', type: 'Website', project: 'Portfolio Website', added: 'Jun 15', color: '#12A594', glyph: 'Li' },
];

export const events: CalEvent[] = [
  { id: 'e1', title: 'Client meeting', type: 'Meeting', typeColor: '#5B57E0', day: '02', mon: 'Jul', time: '3:00 PM', project: 'Portfolio Website', desc: 'Walk through the latest hero designs and gather feedback.' },
  { id: 'e2', title: 'App deadline', type: 'Deadline', typeColor: '#E5645E', day: '03', mon: 'Jul', time: 'All day', project: 'Food Scanner App', desc: 'Submit the beta build for internal review.' },
  { id: 'e3', title: 'Review notes', type: 'Focus Session', typeColor: '#12A594', day: '02', mon: 'Jul', time: '8:00 PM', project: 'Personal', desc: 'Quiet block to review meeting notes and plan tomorrow.' },
  { id: 'e4', title: 'Budget check-in', type: 'Reminder', typeColor: '#D98A2B', day: '05', mon: 'Jul', time: '9:00 AM', project: 'Personal Budget Plan', desc: 'Reconcile the week and update savings target.' },
  { id: 'e5', title: 'Design sync', type: 'Meeting', typeColor: '#5B57E0', day: '06', mon: 'Jul', time: '10:00 AM', project: 'Content Calendar', desc: 'Align on visual direction for the July series.' },
];

export const pluginGroups: PluginGroup[] = [
  {
    label: 'Productivity',
    items: [
      { id: 'gcal', name: 'Google Calendar', desc: 'Sync deadlines, tasks and meetings.', glyph: 'GC', iconBg: '#E4F1FA', iconFg: '#3B9EDB', status: 'Coming Soon' },
      { id: 'gmeet', name: 'Google Meet', desc: 'Generate meeting links automatically.', glyph: 'GM', iconBg: '#E3F5F1', iconFg: '#12A594', status: 'Coming Soon' },
      { id: 'gdrive', name: 'Google Drive', desc: 'Attach files and project resources.', glyph: 'GD', iconBg: '#FBF0E1', iconFg: '#D98A2B', status: 'Coming Soon' },
      { id: 'gmail', name: 'Gmail', desc: 'Turn emails into tasks and notes.', glyph: 'Gm', iconBg: '#FBE9EF', iconFg: '#DE6E8C', status: 'Available Soon' },
      { id: 'notion', name: 'Notion', desc: 'Link Notion pages to projects.', glyph: 'No', iconBg: '#EEEDE9', iconFg: '#3A3A34', status: 'Available Soon' },
      { id: 'slack', name: 'Slack', desc: 'Get updates in your channels.', glyph: 'Sl', iconBg: '#F0EAFB', iconFg: '#8B5CF6', status: 'Available Soon' },
    ],
  },
  {
    label: 'Personal Tools',
    items: [
      { id: 'habit', name: 'Habit Tracker', desc: 'Build streaks and daily routines.', glyph: 'Ha', iconBg: '#E3F5F1', iconFg: '#12A594', status: 'Available Soon' },
      { id: 'budget', name: 'Budget Tracker', desc: 'Track spending against goals.', glyph: 'Bu', iconBg: '#FBF0E1', iconFg: '#D98A2B', status: 'Connected' },
      { id: 'goal', name: 'Goal Tracker', desc: 'Set and measure long-term goals.', glyph: 'Go', iconBg: '#EDECFB', iconFg: '#5B57E0', status: 'Available Soon' },
      { id: 'fileorg', name: 'File Organizer', desc: 'Keep project links tidy.', glyph: 'Fo', iconBg: '#E4F1FA', iconFg: '#3B9EDB', status: 'Available Soon' },
    ],
  },
  {
    label: 'Learning Tools',
    items: [
      { id: 'learnpilot', name: 'LearnPilot Study Toolkit', desc: 'Turn notes & PDFs into review sessions.', glyph: 'LP', iconBg: '#EDECFB', iconFg: '#5B57E0', status: 'Coming Soon' },
      { id: 'pdfrev', name: 'PDF Review Generator', desc: 'Generate questions from a PDF.', glyph: 'PR', iconBg: '#FBE9EF', iconFg: '#DE6E8C', status: 'Coming Soon' },
      { id: 'flashcards', name: 'Flashcards', desc: 'Review by topic and difficulty.', glyph: 'Fc', iconBg: '#E3F5F1', iconFg: '#12A594', status: 'Coming Soon' },
      { id: 'quiz', name: 'Quiz Mode', desc: 'Practice with mixed question types.', glyph: 'Qz', iconBg: '#FBF0E1', iconFg: '#D98A2B', status: 'Coming Soon' },
      { id: 'spaced', name: 'Spaced Repetition', desc: 'Master weak topics over time.', glyph: 'Sr', iconBg: '#E4F1FA', iconFg: '#3B9EDB', status: 'Coming Soon' },
    ],
  },
];

export const allPlugins = (): Plugin[] => pluginGroups.flatMap((g) => g.items);

export function pluginCategory(id: string): string {
  const g = pluginGroups.find((grp) => grp.items.some((i) => i.id === id));
  return g ? g.label : '';
}

export interface Collaborator {
  initials: string;
  color: string;
  name: string;
  email: string;
  role: 'Owner' | 'Editor' | 'Viewer';
  status: string;
}

const collabDir: Record<string, { name: string; email: string; role: 'Editor' | 'Viewer' }> = {
  SC: { name: 'Sam Chen', email: 'sam@example.com', role: 'Editor' },
  MI: { name: 'Maya Idris', email: 'maya@example.com', role: 'Viewer' },
  JL: { name: 'Jordan Lee', email: 'jordan@example.com', role: 'Editor' },
};

export function collaboratorsFor(project: Project): Collaborator[] {
  if (!project.shared) return [];
  return project.avatars.map((a) => {
    const d = collabDir[a.initials] || { name: 'Collaborator', email: 'user@example.com', role: 'Viewer' as const };
    return { initials: a.initials, color: a.color, name: d.name, email: d.email, role: d.role, status: 'Active' };
  });
}

export const today = { dateLine: 'Thursday, July 2', greeting: 'Good morning, Alex', month: 'July 2026' };
