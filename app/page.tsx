"use client";

import { EmptyState } from "@/components/EmptyState";
import { TodoInput } from "@/components/TodoInput";
import { TodoItem } from "@/components/TodoItem";
import { useTodos } from "@/lib/useTodos";

export default function Home() {
  const { todos, hydrated, addTodo, toggleTodo, removeTodo } = useTodos();

  const remaining = todos.filter((t) => !t.completed).length;
  const total = todos.length;

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-6 px-4 py-8 sm:px-6 sm:py-12">
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          ToDo リスト
        </h1>
        <p className="text-sm text-slate-500">
          今日やることを書き出して、ひとつずつ片付けましょう。
        </p>
      </header>

      <section
        aria-label="タスクを追加"
        className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100 sm:p-5"
      >
        <TodoInput onAdd={addTodo} />
      </section>

      <section aria-label="タスク一覧" className="flex flex-col gap-3">
        <div className="flex items-baseline justify-between px-1 text-sm text-slate-500">
          <span>
            残り <span className="font-semibold text-slate-700">{remaining}</span> 件
            {total > 0 && <span className="ml-1">/ 全 {total} 件</span>}
          </span>
        </div>

        {!hydrated ? (
          <div
            aria-hidden
            className="h-24 rounded-xl border border-dashed border-slate-200 bg-white/60"
          />
        ) : todos.length === 0 ? (
          <EmptyState />
        ) : (
          <ul className="flex flex-col gap-2">
            {todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onRemove={removeTodo}
              />
            ))}
          </ul>
        )}
      </section>

      <footer className="mt-auto pt-6 text-center text-xs text-slate-400">
        データはこのブラウザの localStorage に保存されます。
      </footer>
    </main>
  );
}
