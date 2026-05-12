export function EmptyState() {
  return (
    <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-slate-200 bg-white/70 px-6 py-10 text-center">
      <div
        aria-hidden
        className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-50 text-2xl"
      >
        📝
      </div>
      <p className="text-base font-medium text-slate-700">
        まだタスクはありません
      </p>
      <p className="text-sm text-slate-500">
        上の入力欄から最初のタスクを追加してみましょう。
      </p>
    </div>
  );
}
