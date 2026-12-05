import type { ToastProps } from '@ofo/ui/components/toast';
import { TOAST_DURATION_MS } from './constants.ts';
import type { ToastEntry } from './types.ts';

const listeners = new Set<() => void>();
let entry: ToastEntry | null = null;
let nextId = 0;
let timer: ReturnType<typeof setTimeout> | undefined;

const change = (newEntry: ToastEntry | null) => {
  entry = newEntry;
  listeners.forEach(listener => listener());
};

export const toastStore = {
  read: () => entry,
  show: (toast: ToastProps) => {
    clearTimeout(timer);
    timer = setTimeout(() => change(null), TOAST_DURATION_MS);
    change({ id: nextId++, toast });
  },
  subscribe: (listener: () => void) => {
    listeners.add(listener);

    return () => {
      listeners.delete(listener);
    };
  },
};
