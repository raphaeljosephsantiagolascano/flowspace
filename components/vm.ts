import { colors, priorityStyle, statusStyle } from '../theme/colors';
import { Task } from '../data/mock';

export interface TaskVM extends Task {
  done: boolean;
  titleColor: string;
  strike: boolean;
  prFg: string;
  prBg: string;
  stFg: string;
  stBg: string;
  dueFg: string;
}

/** Derive display styling for a task, honoring done state (port of `mkTask`). */
export function taskVM(t: Task, done: boolean): TaskVM {
  const [prFg, prBg] = priorityStyle[t.priority];
  const [stFg, stBg] = statusStyle[t.status];
  return {
    ...t,
    done,
    titleColor: done ? colors.textPlaceholder : colors.textPrimary,
    strike: done,
    prFg,
    prBg,
    stFg,
    stBg,
    dueFg: t.bucket === 'overdue' ? colors.danger : colors.textLabel,
  };
}
