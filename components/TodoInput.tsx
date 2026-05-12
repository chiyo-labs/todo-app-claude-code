"use client";

import { useState, type FormEvent } from "react";

type Props = {
  onAdd: (text: string) => void;
};

export function TodoInput({ onAdd }: Props) {
  const [text, setText] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd(text);
    setText("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-2 sm:flex-row sm:gap-3"
    >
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
        className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 shadow-sm transition focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-200"
      />
      <button
        type="submit"
        disabled={!text.trim()}
        className="rounded-xl bg-sky-500 px-5 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-sky-600 active:bg-sky-700 disabled:cursor-not-allowed disabled:bg-slate-300"
      >
        追加する
      </button>
    </form>
  );
}
