import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { Task } from './mock';

export type SheetKind =
  | 'quickAdd'
  | 'createTask'
  | 'createProject'
  | 'createNote'
  | 'addEvent'
  | null;

interface AppState {
  doneIds: string[];
  toggleDone: (id: string) => void;
  isDone: (task: Task) => boolean;
  sheet: SheetKind;
  openSheet: (kind: Exclude<SheetKind, null>) => void;
  closeSheet: () => void;
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [doneIds, setDoneIds] = useState<string[]>([]);
  const [sheet, setSheet] = useState<SheetKind>(null);

  const toggleDone = useCallback((id: string) => {
    setDoneIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }, []);

  const isDone = useCallback(
    (task: Task) => doneIds.includes(task.id) || task.status === 'Done',
    [doneIds]
  );

  const openSheet = useCallback((kind: Exclude<SheetKind, null>) => setSheet(kind), []);
  const closeSheet = useCallback(() => setSheet(null), []);

  const value = useMemo(
    () => ({ doneIds, toggleDone, isDone, sheet, openSheet, closeSheet }),
    [doneIds, toggleDone, isDone, sheet, openSheet, closeSheet]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppState {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
