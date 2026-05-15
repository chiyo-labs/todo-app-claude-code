"use client";

import { useState, type SubmitEvent } from "react";
import {
  CATEGORIES,
  NIGHT_SHIFT_PHASES,
  type Category,
  type NightShiftPhase,
  type WorkMode,
} from "@/lib/types";
import { THEMES, getCategoryStyle } from "@/lib/theme";

type Props = {
  onAdd: (
    text: string,
    category: Category,
    nightPhase?: NightShiftPhase,
  ) => void;
  mode: WorkMode;
};

export function TodoInput({ onAdd, mode }: Props) {
  const [text, setText] = useState("");
  const [category, setCategory] = useState<Category>("work");
  const [nightPhase, setNightPhase] = useState<NightShiftPhase>("entry");
  const t = THEMES[mode];

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd(text, category, mode === "night" ? nightPhase : undefined);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <label htmlFor="todo-input" className="sr-only">
        新しいタスク
      </label>
      <input
        id="todo-input"
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="やることを入力…"
        maxLength={140}
        className={`w-full rounded-xl px-4 py-3 text-base shadow-sm transition focus:outline-none ${t.input} ${t.inputFocus}`}
      />

      <fieldset className="flex flex-col gap-2">
        <legend className={`text-xs font-medium ${t.subText}`}>
          カテゴリを選択
        </legend>
        <div
          role="radiogroup"
          aria-label="カテゴリを選択"
          className="flex flex-wrap gap-2"
        >
          {CATEGORIES.map((c) => {
            const style = getCategoryStyle(c.value);
            const active = category === c.value;
            return (
              <button
                key={c.value}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setCategory(c.value)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition focus:outline-none focus:ring-2 focus:ring-offset-1 ${
                  active
                    ? `${style.badge} ring-offset-transparent`
                    : `${style.badge} opacity-60 hover:opacity-100`
                }`}
              >
                <span
                  aria-hidden
                  className={`h-2 w-2 shrink-0 rounded-full ${style.dot}`}
                />
                {c.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      {mode === "night" && (
        <fieldset className="flex flex-col gap-2">
          <legend className={`text-xs font-medium ${t.subText}`}>
            スケジュール（夜勤）
          </legend>
          <div
            role="radiogroup"
            aria-label="入りか明けか"
            className="grid grid-cols-2 gap-2"
          >
            {NIGHT_SHIFT_PHASES.map(({ value, label }) => {
              const active = nightPhase === value;
              return (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setNightPhase(value)}
                  className={`min-h-[44px] rounded-xl px-3 py-2 text-left text-xs font-semibold leading-snug transition focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-offset-transparent sm:text-sm ${
                    active
                      ? t.switcherActive
                      : `${t.switcherTrack} ${t.headingText} ${t.switcherInactive}`
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      <button
        type="submit"
        disabled={!text.trim()}
        className={`rounded-xl px-5 py-3 text-base font-semibold shadow-sm transition disabled:cursor-not-allowed ${t.primaryButton} ${t.primaryButtonDisabled}`}
      >
        追加する
      </button>
    </form>
  );
}
