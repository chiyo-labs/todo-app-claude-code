export type Category = "work" | "study" | "house" | "shopping" | "other";

export type WorkMode = "day" | "night" | "holiday";

/** 夜勤2日間スケジュール：1日目（入り） / 2日目（明け） */
export type NightShiftPhase = "entry" | "leave";

export type Todo = {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
  category: Category;
  /** 夜勤スケジュール上の区分（未設定は互換のため「入り」扱い） */
  nightPhase?: NightShiftPhase;
};

export const NIGHT_SHIFT_PHASES: {
  value: NightShiftPhase;
  label: string;
  shortLabel: string;
}[] = [
  { value: "entry", label: "1日目（入り）", shortLabel: "入り" },
  { value: "leave", label: "2日目（明け）", shortLabel: "明け" },
];

export const CATEGORIES: { value: Category; label: string }[] = [
  { value: "work", label: "仕事" },
  { value: "study", label: "勉強" },
  { value: "house", label: "家事" },
  { value: "shopping", label: "買い物" },
  { value: "other", label: "その他" },
];

export const WORK_MODES: { value: WorkMode; label: string; icon: string }[] = [
  { value: "day", label: "日勤", icon: "☀️" },
  { value: "night", label: "夜勤", icon: "🌙" },
  { value: "holiday", label: "休日", icon: "🏖️" },
];
