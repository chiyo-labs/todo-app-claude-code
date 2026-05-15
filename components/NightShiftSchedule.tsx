"use client";

import { TodoItem } from "@/components/TodoItem";
import { getEffectiveNightPhase } from "@/lib/nightShift";
import { THEMES } from "@/lib/theme";
import {
  NIGHT_SHIFT_PHASES,
  type NightShiftPhase,
  type Todo,
  type WorkMode,
} from "@/lib/types";

type Props = {
  todos: Todo[];
  mode: WorkMode;
  currentTaskId: string | null;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
  onSetCurrent: (id: string) => void;
  onClearCurrent: () => void;
  onNightPhaseChange: (id: string, phase: NightShiftPhase) => void;
};

function todosInPhase(todos: Todo[], phase: NightShiftPhase): Todo[] {
  return todos.filter((todo) => getEffectiveNightPhase(todo) === phase);
}

export function NightShiftSchedule({
  todos,
  mode,
  currentTaskId,
  onToggle,
  onRemove,
  onSetCurrent,
  onClearCurrent,
  onNightPhaseChange,
}: Props) {
  const t = THEMES[mode];

  return (
    <div aria-label="2日間スケジュール" className="flex flex-col gap-8">
      {todos.length === 0 && (
        <div
          className={`rounded-xl px-4 py-5 text-center text-sm leading-relaxed shadow-sm ${t.surface} ${t.surfaceRing} ${t.subText}`}
        >
          まだタスクはありません。上のフォームから追加できます（
          <span className={`font-semibold ${t.headingText}`}>入り</span> /{" "}
          <span className={`font-semibold ${t.headingText}`}>明け</span>
          を選んで登録してください）。
        </div>
      )}
      {NIGHT_SHIFT_PHASES.map(({ value, label }) => {
        const phaseTodos = todosInPhase(todos, value);
        return (
          <section
            key={value}
            aria-label={label}
            className="flex flex-col gap-3"
          >
            <div
              className={`rounded-xl px-4 py-3 shadow-sm ${t.surface} ${t.surfaceRing}`}
            >
              <h2
                className={`text-base font-bold tracking-tight sm:text-lg ${t.highlightLabel}`}
              >
                {label}
              </h2>
              <p className={`mt-0.5 text-xs ${t.subText}`}>
                {value === "entry"
                  ? "出勤から帰宅までの想定タスク"
                  : "仮眠明け〜次の勤務前までの想定タスク"}
              </p>
            </div>

            {phaseTodos.length === 0 ? (
              <p
                className={`rounded-lg border border-dashed px-4 py-6 text-center text-sm ${t.itemBorder} ${t.subText}`}
              >
                まだタスクがありません
              </p>
            ) : (
              <ul className="flex flex-col gap-2">
                {phaseTodos.map((todo) => (
                  <TodoItem
                    key={todo.id}
                    todo={todo}
                    mode={mode}
                    isCurrent={todo.id === currentTaskId}
                    onToggle={onToggle}
                    onRemove={onRemove}
                    onSetCurrent={onSetCurrent}
                    onClearCurrent={onClearCurrent}
                    nightPhase={{
                      value: getEffectiveNightPhase(todo),
                      onChange: (phase) => onNightPhaseChange(todo.id, phase),
                    }}
                  />
                ))}
              </ul>
            )}
          </section>
        );
      })}
    </div>
  );
}
