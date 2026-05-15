"use client";

import { useCallback, useSyncExternalStore } from "react";
import { useIsClient } from "./useIsClient";

const STORAGE_KEY = "todo-app-claude-code:currentTaskId";

const UNINIT = Symbol("uninit");
let cache: string | null | typeof UNINIT = UNINIT;
const listeners = new Set<() => void>();

function readId(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw && raw.length > 0 ? raw : null;
  } catch {
    return null;
  }
}

function getSnapshot(): string | null {
  if (cache === UNINIT) cache = readId();
  return cache;
}

function getServerSnapshot(): string | null {
  return null;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function commit(next: string | null) {
  cache = next;
  if (typeof window !== "undefined") {
    try {
      if (next) {
        window.localStorage.setItem(STORAGE_KEY, next);
      } else {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // ストレージ容量超過などは無視
    }
  }
  listeners.forEach((l) => l());
}

export function useCurrentTaskId() {
  const currentTaskId = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );
  const hydrated = useIsClient();

  const setCurrentTaskId = useCallback((id: string | null) => {
    commit(id);
  }, []);

  return { currentTaskId, setCurrentTaskId, hydrated };
}
