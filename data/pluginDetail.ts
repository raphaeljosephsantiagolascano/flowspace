import { Plugin, pluginCategory } from './mock';
import { pluginStatusStyle } from '../theme/colors';

export interface PluginFeature {
  emoji: string;
  title: string;
  desc: string;
  rich: boolean;
}

export interface PluginDetail {
  category: string;
  statusFg: string;
  statusBg: string;
  desc: string;
  statusNote: string;
  featureHeading: string;
  features: PluginFeature[];
  footerNote: string;
  primaryBtn: string;
}

const simple = (arr: string[]): PluginFeature[] => arr.map((t) => ({ emoji: '→', title: t, desc: '', rich: false }));
const rich = (arr: [string, string, string][]): PluginFeature[] => arr.map((f) => ({ emoji: f[0], title: f[1], desc: f[2], rich: true }));

/** Port of `pluginDetailVals` — copy varies by plugin id / status. */
export function pluginDetail(plugin: Plugin): PluginDetail {
  const [statusFg, statusBg] = pluginStatusStyle[plugin.status];
  let desc = plugin.desc;
  let features: PluginFeature[] = [];
  let featureHeading = "What you'll be able to do";
  let footerNote = 'This plugin is a placeholder for now. Actions are not active yet.';
  let primaryBtn = 'Enable Later';
  let statusNote: string;

  if (plugin.status === 'Connected') {
    statusNote = 'This plugin is connected and active in your workspace.';
    primaryBtn = 'Manage Plugin';
  } else {
    statusNote = 'Coming soon. This integration is not active yet.';
  }

  if (plugin.id === 'gcal') {
    desc = 'Sync deadlines, tasks, meetings, and focus sessions with your Google Calendar.';
    features = simple(['Add deadlines to calendar', 'Schedule events', 'View upcoming events', 'Sync reminders']);
  } else if (plugin.id === 'gmeet') {
    desc = 'Generate meeting links for project check-ins, shared work, and online discussions.';
    features = simple(['Create Meet links', 'Attach links to meetings', 'Copy meeting links', 'Invite collaborators']);
  } else if (plugin.id === 'gdrive') {
    desc = 'Attach files, documents, PDFs, folders, and project resources from Google Drive.';
    features = simple(['Attach Drive files', 'Upload files', 'Share files with collaborators', 'Organize project resources']);
  } else if (plugin.id === 'learnpilot') {
    desc = 'LearnPilot turns your notes and PDFs into flashcards, quizzes, summaries, and review sessions. An optional learning plugin inside FlowSpace.';
    featureHeading = 'Features';
    primaryBtn = 'Join Waitlist';
    footerNote = 'LearnPilot will be built later as an optional plugin. FlowSpace remains useful even without it.';
    features = rich([
      ['📄', 'PDF Review Generator', 'Upload a PDF and automatically generate review questions, flashcards, summaries, and answer keys.'],
      ['🃏', 'Flashcards', 'Create and review flashcards by topic, difficulty, or schedule.'],
      ['✅', 'Quiz Mode', 'Practice with multiple choice, true or false, identification, and short-answer questions.'],
      ['🔁', 'Spaced Repetition', 'Review difficult topics more often and master easy ones over time.'],
      ['📝', 'Notes to Flashcards', 'Turn your notes into study cards automatically.'],
      ['📊', 'Study Progress', 'Track mastered cards, weak topics, streaks, and review history.'],
    ]);
  } else {
    features = rich([
      ['✨', plugin.name, plugin.desc],
      ['🔗', 'Connect to projects', 'Attach this tool to any project when you need it.'],
    ]);
  }

  return {
    category: pluginCategory(plugin.id),
    statusFg,
    statusBg,
    desc,
    statusNote,
    featureHeading,
    features,
    footerNote,
    primaryBtn,
  };
}
