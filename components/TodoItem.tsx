"use client";

import type { Todo } from "@/lib/types";

type Props = {
  todo: Todo;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
};

export function TodoItem({ todo, onToggle, onRemove }: Props) {
  return (
    <li
      className={`group flex items-center gap-3 rounded-xl border px-3 py-3 shadow-sm transition sm:px-4 ${
        todo.completed
          ? "border-slate-200 bg-slate-50"
          : "border-slate-200 bg-white"
      }`}
    >
      <label className="flex flex-1 cursor-pointer items-center gap-3">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className="h-5 w-5 shrink-0 cursor-pointer rounded border-slate-300 text-sky-500 focus:ring-sky-300"
          aria-label={todo.completed ? "未完了に戻す" : "完了にする"}
        />
        <span
          className={`flex-1 break-words text-base leading-relaxed transition ${
            todo.completed
              ? "text-slate-400 line-through"
              : "text-slate-800"
          }`}
        >
          {todo.text}
        </span>
      </label>

      <button
        type="button"
        onClick={() => onRemove(todo.id)}
        aria-label="このタスクを削除"
        className="shrink-0 rounded-lg border border-rose-100 bg-rose-50 px-3 py-2 text-sm font-semibold text-rose-600 transition hover:bg-rose-100 active:bg-rose-200"
      >
        削除
      </button>
    </li>
  );
}
