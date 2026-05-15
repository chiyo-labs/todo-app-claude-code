"use client";

import { WORK_MODES, type WorkMode } from "@/lib/types";
import { THEMES } from "@/lib/theme";

type Props = {
  mode: WorkMode;
  onChange: (next: WorkMode) => void;
};

export function ModeSwitcher({ mode, onChange }: Props) {
  const t = THEMES[mode];
  const currentLabel = WORK_MODES.find((m) => m.value === mode);

  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
      <div
        className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${t.switcherTrack} ${t.headingText}`}
        aria-live="polite"
      >
        <span aria-hidden>{currentLabel?.icon}</span>
        <span>
          現在のモード：
          <span className={`ml-1 ${t.highlightLabel}`}>
            {currentLabel?.label}
          </span>
        </span>
      </div>

      <div
        role="radiogroup"
        aria-label="勤務モードを切り替え"
        className={`inline-flex rounded-full p-1 ${t.switcherTrack}`}
      >
        {WORK_MODES.map((m) => {
          const active = mode === m.value;
          return (
            <button
              key={m.value}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onChange(m.value)}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold transition focus:outline-none focus:ring-2 focus:ring-offset-1 ${
                active ? t.switcherActive : t.switcherInactive
              }`}
            >
              <span aria-hidden>{m.icon}</span>
              {m.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
