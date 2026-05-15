"use client";

import { CurrentTask } from "@/components/CurrentTask";
import { EmptyState } from "@/components/EmptyState";
import { ModeSwitcher } from "@/components/ModeSwitcher";
import { NightShiftSchedule } from "@/components/NightShiftSchedule";
import { TodoInput } from "@/components/TodoInput";
import { TodoItem } from "@/components/TodoItem";
import { THEMES } from "@/lib/theme";
import { useCurrentTaskId } from "@/lib/useCurrentTaskId";
import { useTodos } from "@/lib/useTodos";
import { useWorkMode } from "@/lib/useWorkMode";

export default function Home() {
  const { todos, hydrated, addTodo, toggleTodo, removeTodo, setTodoNightPhase } =
    useTodos();
  const { mode, setMode } = useWorkMode();
  const { currentTaskId, setCurrentTaskId } = useCurrentTaskId();
  const t = THEMES[mode];

  const remaining = todos.filter((todo) => !todo.completed).length;
  const total = todos.length;
  const currentTodo = currentTaskId
    ? todos.find((todo) => todo.id === currentTaskId && !todo.completed)
    : undefined;

  const handleToggle = (id: string) => {
    const before = todos.find((t) => t.id === id);
    toggleTodo(id);
    // 未完了→完了 に切り替えたタスクが「最優先」だった場合は選択を解除
    if (id === currentTaskId && before && !before.completed) {
      setCurrentTaskId(null);
    }
  };

  const handleRemove = (id: string) => {
    removeTodo(id);
    if (id === currentTaskId) {
      setCurrentTaskId(null);
    }
  };

  const handleSetCurrent = (id: string) => {
    setCurrentTaskId(id);
  };

  const handleClearCurrent = () => {
    setCurrentTaskId(null);
  };

  return (
    <div
      className={`min-h-screen w-full transition-colors duration-300 ${t.body}`}
    >
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-6 px-4 py-8 sm:px-6 sm:py-12">
        <ModeSwitcher mode={mode} onChange={setMode} />

        <header className="flex flex-col gap-1">
          <h1
            className={`text-2xl font-bold tracking-tight sm:text-3xl ${t.headingText}`}
          >
            ToDo リスト
          </h1>
          <p className={`text-sm ${t.subText}`}>
            今日やることを書き出して、ひとつずつ片付けましょう。
          </p>
        </header>

        {hydrated && currentTodo && (
          <CurrentTask
            todo={currentTodo}
            mode={mode}
            onComplete={handleToggle}
            onClear={handleClearCurrent}
          />
        )}

        <section
          aria-label="タスクを追加"
          className={`rounded-2xl p-4 shadow-sm sm:p-5 ${t.surface} ${t.surfaceRing}`}
        >
          <TodoInput onAdd={addTodo} mode={mode} />
        </section>

        <section aria-label="タスク一覧" className="flex flex-col gap-3">
          <div
            className={`flex items-baseline justify-between px-1 text-sm ${t.subText}`}
          >
            <span>
              残り{" "}
              <span className={`font-semibold ${t.headingText}`}>
                {remaining}
              </span>{" "}
              件
              {total > 0 && <span className="ml-1">/ 全 {total} 件</span>}
            </span>
          </div>

          {!hydrated ? (
            <div
              aria-hidden
              className={`h-24 rounded-xl border border-dashed ${t.itemBorder} opacity-60`}
            />
          ) : mode === "night" ? (
            <NightShiftSchedule
              todos={todos}
              mode={mode}
              currentTaskId={currentTaskId}
              onToggle={handleToggle}
              onRemove={handleRemove}
              onSetCurrent={handleSetCurrent}
              onClearCurrent={handleClearCurrent}
              onNightPhaseChange={setTodoNightPhase}
            />
          ) : todos.length === 0 ? (
            <EmptyState mode={mode} />
          ) : (
            <ul className="flex flex-col gap-2">
              {todos.map((todo) => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  mode={mode}
                  isCurrent={todo.id === currentTaskId}
                  onToggle={handleToggle}
                  onRemove={handleRemove}
                  onSetCurrent={handleSetCurrent}
                  onClearCurrent={handleClearCurrent}
                />
              ))}
            </ul>
          )}
        </section>

        <footer className={`mt-auto pt-6 text-center text-xs ${t.footerText}`}>
          データはこのブラウザの localStorage に保存されます。
        </footer>
      </main>
    </div>
  );
}
