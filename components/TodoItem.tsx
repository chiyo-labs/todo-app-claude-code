"use client";

import {
  NIGHT_SHIFT_PHASES,
  type NightShiftPhase,
  type Todo,
  type WorkMode,
} from "@/lib/types";
import { THEMES, getCategoryStyle } from "@/lib/theme";

type Props = {
  todo: Todo;
  mode: WorkMode;
  isCurrent: boolean;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
  onSetCurrent: (id: string) => void;
  onClearCurrent: () => void;
  /** 夜勤モードの2日間表示時のみ：入り / 明けの切り替え */
  nightPhase?: {
    value: NightShiftPhase;
    onChange: (phase: NightShiftPhase) => void;
  };
};

export function TodoItem({
  todo,
  mode,
  isCurrent,
  onToggle,
  onRemove,
  onSetCurrent,
  onClearCurrent,
  nightPhase,
}: Props) {
  const t = THEMES[mode];
  const cat = getCategoryStyle(todo.category);

  const baseRow = todo.completed ? t.surfaceCompleted : t.itemBorder;
  const rowHighlight = isCurrent && !todo.completed ? t.highlightRing : "";

  return (
    <li
      className={`group flex flex-col gap-3 rounded-xl border px-3 py-3 shadow-sm transition sm:flex-row sm:items-start sm:px-4 ${baseRow} ${rowHighlight}`}
    >
      <label className="flex flex-1 cursor-pointer items-start gap-3">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className="mt-1 h-5 w-5 shrink-0 cursor-pointer rounded border-slate-300 text-sky-500 focus:ring-sky-300"
          aria-label={todo.completed ? "未完了に戻す" : "完了にする"}
        />
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className={`inline-flex w-fit items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-semibold ${cat.badge}`}
            >
              <span
                aria-hidden
                className={`h-1.5 w-1.5 rounded-full ${cat.dot}`}
              />
              {cat.label}
            </span>
            {isCurrent && !todo.completed && (
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold ${t.switcherActive}`}
              >
                <span aria-hidden>🎯</span>最優先中
              </span>
            )}
          </div>
          <span
            className={`break-words text-base leading-relaxed transition ${
              todo.completed ? `${t.mutedText} line-through` : t.headingText
            }`}
          >
            {todo.text}
          </span>
        </div>
      </label>

      <div className="flex w-full shrink-0 flex-col gap-2 sm:w-auto sm:min-w-[9rem]">
        {nightPhase && (
          <div
            role="radiogroup"
            aria-label="入りか明けか"
            className="grid w-full grid-cols-2 gap-2"
          >
            {NIGHT_SHIFT_PHASES.map(({ value, shortLabel }) => {
              const active = nightPhase.value === value;
              return (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => nightPhase.onChange(value)}
                  className={`min-h-[44px] rounded-lg px-2 text-xs font-semibold transition focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-offset-transparent ${
                    active ? t.switcherActive : `${t.switcherTrack} ${t.headingText} ${t.switcherInactive}`
                  }`}
                >
                  {shortLabel}
                </button>
              );
            })}
          </div>
        )}
        <div className="flex items-center gap-2 sm:flex-col sm:items-stretch sm:gap-2">
        {!todo.completed &&
          (isCurrent ? (
            <button
              type="button"
              onClick={onClearCurrent}
              aria-label="最優先を解除する"
              className={`min-h-[44px] shrink-0 rounded-lg px-3 py-2 text-sm font-semibold shadow-sm transition ${t.itemBorder} ${t.headingText} hover:brightness-[0.98] active:brightness-95`}
            >
              最優先を解除
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onSetCurrent(todo.id)}
              aria-label="このタスクを最優先タスクにする"
              className={`min-h-[44px] shrink-0 rounded-lg px-3 py-2 text-sm font-semibold shadow-sm transition ${t.primaryButton}`}
            >
              最優先にする
            </button>
          ))}
        <button
          type="button"
          onClick={() => onRemove(todo.id)}
          aria-label="このタスクを削除"
          className={`min-h-[44px] shrink-0 rounded-lg px-3 py-2 text-sm font-semibold transition ${t.dangerButton}`}
        >
          削除
        </button>
        </div>
      </div>
    </li>
  );
}
