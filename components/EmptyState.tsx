import type { WorkMode } from "@/lib/types";
import { THEMES } from "@/lib/theme";

type Props = {
  mode: WorkMode;
};

export function EmptyState({ mode }: Props) {
  const t = THEMES[mode];
  return (
    <div
      className={`flex flex-col items-center gap-2 rounded-xl border border-dashed px-6 py-10 text-center ${t.itemBorder}`}
    >
      <div
        aria-hidden
        className={`flex h-12 w-12 items-center justify-center rounded-full text-2xl ${t.surface} ${t.surfaceRing}`}
      >
        📝
      </div>
      <p className={`text-base font-medium ${t.headingText}`}>
        まだタスクはありません
      </p>
      <p className={`text-sm ${t.subText}`}>
        上の入力欄から最初のタスクを追加してみましょう。
      </p>
    </div>
  );
}
