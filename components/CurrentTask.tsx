"use client";

import type { Todo, WorkMode } from "@/lib/types";
import { THEMES, getCategoryStyle } from "@/lib/theme";

type Props = {
  todo: Todo;
  mode: WorkMode;
  onComplete: (id: string) => void;
  onClear: () => void;
};

export function CurrentTask({ todo, mode, onComplete, onClear }: Props) {
  const t = THEMES[mode];
  const cat = getCategoryStyle(todo.category);

  return (
    <section
      aria-label="最優先タスク"
      className={`rounded-2xl p-5 shadow-md sm:p-6 ${t.highlightSurface} ${t.highlightRing}`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span aria-hidden className="text-lg">
            🎯
          </span>
          <span
            className={`text-sm font-bold tracking-wide ${t.highlightLabel}`}
          >
            最優先タスク
          </span>
        </div>
        <button
          type="button"
          onClick={onClear}
          aria-label="最優先タスクの選択を解除"
          className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-semibold transition ${t.switcherInactive}`}
        >
          選択を解除
        </button>
      </div>

      <div className="mt-3 flex flex-col gap-3">
        <span
          className={`inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${cat.badge}`}
        >
          <span aria-hidden className={`h-2 w-2 rounded-full ${cat.dot}`} />
          {cat.label}
        </span>
        <p
          className={`break-words text-xl font-bold leading-snug sm:text-2xl ${t.headingText}`}
        >
          {todo.text}
        </p>
        <button
          type="button"
          onClick={() => onComplete(todo.id)}
          className={`mt-1 min-h-[44px] self-start rounded-xl px-5 py-2.5 text-sm font-semibold shadow-sm transition ${t.primaryButton}`}
        >
          完了にする
        </button>
      </div>
    </section>
  );
}
