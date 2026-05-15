"use client";

import { useCallback, useSyncExternalStore } from "react";
import type { Category, NightShiftPhase, Todo } from "./types";
import { useIsClient } from "./useIsClient";

const STORAGE_KEY = "todo-app-claude-code:todos";

const VALID_CATEGORIES: Category[] = [
  "work",
  "study",
  "house",
  "shopping",
  "other",
];

function isCategory(value: unknown): value is Category {
  return (
    typeof value === "string" &&
    (VALID_CATEGORIES as string[]).includes(value)
  );
}

function isNightShiftPhase(value: unknown): value is NightShiftPhase {
  return value === "entry" || value === "leave";
}

type StoredTodo = Omit<Todo, "category" | "nightPhase"> & {
  category?: unknown;
  nightPhase?: unknown;
};

function isStoredTodoArray(value: unknown): value is StoredTodo[] {
  return (
    Array.isArray(value) &&
    value.every(
      (item) =>
        item !== null &&
        typeof item === "object" &&
        typeof (item as StoredTodo).id === "string" &&
        typeof (item as StoredTodo).text === "string" &&
        typeof (item as StoredTodo).completed === "boolean" &&
        typeof (item as StoredTodo).createdAt === "number",
    )
  );
}

function readTodos(): Todo[] {
  if (typeof window === "undefined") return EMPTY;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY;
    const parsed: unknown = JSON.parse(raw);
    if (!isStoredTodoArray(parsed)) return EMPTY;
    return parsed.map((t) => ({
      id: t.id,
      text: t.text,
      completed: t.completed,
      createdAt: t.createdAt,
      category: isCategory(t.category) ? t.category : "other",
      ...(isNightShiftPhase(t.nightPhase) ? { nightPhase: t.nightPhase } : {}),
    }));
  } catch {
    return EMPTY;
  }
}

const EMPTY: Todo[] = [];
let cache: Todo[] | null = null;
const listeners = new Set<() => void>();

function getSnapshot(): Todo[] {
  if (cache === null) cache = readTodos();
  return cache;
}

function getServerSnapshot(): Todo[] {
  return EMPTY;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function commit(next: Todo[]) {
  cache = next;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ストレージ容量超過などは無視
    }
  }
  listeners.forEach((l) => l());
}

function generateId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function useTodos() {
  const todos = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const hydrated = useIsClient();

  const addTodo = useCallback(
    (text: string, category: Category, nightPhase?: NightShiftPhase) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      const newTodo: Todo = {
        id: generateId(),
        text: trimmed,
        completed: false,
        createdAt: Date.now(),
        category,
        ...(nightPhase !== undefined ? { nightPhase } : {}),
      };
      commit([newTodo, ...getSnapshot()]);
    },
    [],
  );

  const toggleTodo = useCallback((id: string) => {
    commit(
      getSnapshot().map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t,
      ),
    );
  }, []);

  const removeTodo = useCallback((id: string) => {
    commit(getSnapshot().filter((t) => t.id !== id));
  }, []);

  const setTodoNightPhase = useCallback(
    (id: string, nightPhase: NightShiftPhase) => {
      commit(
        getSnapshot().map((t) =>
          t.id === id ? { ...t, nightPhase } : t,
        ),
      );
    },
    [],
  );

  return {
    todos,
    hydrated,
    addTodo,
    toggleTodo,
    removeTodo,
    setTodoNightPhase,
  };
}
