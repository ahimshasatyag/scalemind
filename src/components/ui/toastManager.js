import { createContext, useContext, useSyncExternalStore } from 'react';

const DEFAULT_TIMEOUT = 4800;

export function createToastManager() {
  let nextId = 1;
  let toasts = [];
  const listeners = new Set();
  const timers = new Map();

  const emit = () => {
    for (const listener of listeners) {
      listener();
    }
  };

  const clearTimer = (id) => {
    const entry = timers.get(id);
    if (entry?.timerId) {
      window.clearTimeout(entry.timerId);
    }
    timers.delete(id);
  };

  const close = (id) => {
    clearTimer(id);
    const exists = toasts.some((item) => item.id === id);
    if (!exists) return;
    toasts = toasts.filter((item) => item.id !== id);
    emit();
  };

  const scheduleClose = (id, duration) => {
    clearTimer(id);
    if (typeof window === 'undefined' || !duration || duration <= 0) return;

    const startedAt = Date.now();
    const timerId = window.setTimeout(() => close(id), duration);
    timers.set(id, { timerId, startedAt, remaining: duration });
  };

  const pauseAll = () => {
    const now = Date.now();
    for (const entry of timers.values()) {
      if (entry.timerId) {
        window.clearTimeout(entry.timerId);
        const elapsed = now - entry.startedAt;
        entry.remaining = Math.max(0, entry.remaining - elapsed);
        entry.timerId = null;
      }
    }
  };

  const resumeAll = () => {
    for (const [id, entry] of timers.entries()) {
      if (!entry.timerId && entry.remaining > 0) {
        entry.startedAt = Date.now();
        entry.timerId = window.setTimeout(() => close(id), entry.remaining);
      }
    }
  };

  const add = (options) => {
    const id = options.id ?? `toast-${nextId++}`;
    const type = options.type ?? 'default';
    const timeout =
      options.timeout !== undefined
        ? options.timeout
        : type === 'loading'
          ? 0
          : DEFAULT_TIMEOUT;

    const item = {
      id,
      type,
      title: options.title ?? '',
      description: options.description ?? '',
      timeout,
      createdAt: Date.now(),
      actionProps: options.actionProps ?? null,
    };

    toasts = [item, ...toasts.filter((t) => t.id !== id)].slice(0, 5);
    emit();

    if (timeout > 0) {
      scheduleClose(id, timeout);
    }

    return id;
  };

  const update = (id, patch) => {
    let updatedItem = null;
    toasts = toasts.map((item) => {
      if (item.id !== id) return item;
      const nextType = patch.type ?? item.type;
      const nextTimeout =
        patch.timeout !== undefined
          ? patch.timeout
          : nextType === 'loading'
            ? 0
            : DEFAULT_TIMEOUT;

      updatedItem = {
        ...item,
        ...patch,
        type: nextType,
        timeout: nextTimeout,
        createdAt: Date.now(),
      };
      return updatedItem;
    });

    if (!updatedItem) return;
    emit();

    if (updatedItem.timeout > 0) {
      scheduleClose(id, updatedItem.timeout);
    } else {
      clearTimer(id);
    }
  };

  const subscribe = (listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  };

  const getSnapshot = () => toasts;

  return {
    add,
    update,
    close,
    pauseAll,
    resumeAll,
    subscribe,
    getSnapshot,
  };
}

export const toast = createToastManager();

export const ToastContext = createContext(toast);

export function useToastManager() {
  const manager = useContext(ToastContext);
  const toasts = useSyncExternalStore(
    manager.subscribe,
    manager.getSnapshot,
    manager.getSnapshot
  );

  return {
    toasts,
    add: manager.add,
    update: manager.update,
    close: manager.close,
    pauseAll: manager.pauseAll,
    resumeAll: manager.resumeAll,
  };
}
