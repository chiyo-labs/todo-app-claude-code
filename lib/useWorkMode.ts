"use client";

import { useCallback, useSyncExternalStore } from "react";
import type { WorkMode } from "./types";
import { useIsClient } from "./useIsClient";

const STORAGE_KEY = "todo-app-claude-code:workMode";
const DEFAULT_MODE: WorkMode = "day";

function isWorkMode(value: unknown): value is WorkMode {
  return value === "day" || value === "night" || value === "holiday";
}

function readMode(): WorkMode {
  if (typeof window === "undefined") return DEFAULT_MODE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return isWorkMode(raw) ? raw : DEFAULT_MODE;
  } catch {
    return DEFAULT_MODE;
  }
}

let cache: WorkMode | null = null;
const listeners = new Set<() => void>();

function getSnapshot(): WorkMode {
  if (cache === null) cache = readMode();
  return cache;
}

function getServerSnapshot(): WorkMode {
  return DEFAULT_MODE;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function commit(next: WorkMode) {
  cache = next;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ストレージ容量超過などは無視
    }
  }
  listeners.forEach((l) => l());
}

export function useWorkMode() {
  const mode = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const hydrated = useIsClient();

  const setMode = useCallback((next: WorkMode) => {
    commit(next);
  }, []);

  return { mode, setMode, hydrated };
}
