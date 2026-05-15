import type { Category, WorkMode } from "./types";

export type Theme = {
  body: string;
  headingText: string;
  subText: string;
  mutedText: string;
  surface: string;
  surfaceRing: string;
  surfaceCompleted: string;
  itemBorder: string;
  input: string;
  inputFocus: string;
  primaryButton: string;
  primaryButtonDisabled: string;
  dangerButton: string;
  highlightSurface: string;
  highlightRing: string;
  highlightLabel: string;
  footerText: string;
  switcherTrack: string;
  switcherActive: string;
  switcherInactive: string;
};

export const THEMES: Record<WorkMode, Theme> = {
  day: {
    body: "bg-slate-50 text-slate-900",
    headingText: "text-slate-900",
    subText: "text-slate-500",
    mutedText: "text-slate-400",
    surface: "bg-white",
    surfaceRing: "ring-1 ring-slate-100",
    surfaceCompleted: "bg-slate-50 border-slate-200",
    itemBorder: "border-slate-200 bg-white",
    input:
      "border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400",
    inputFocus: "focus:border-sky-400 focus:ring-2 focus:ring-sky-200",
    primaryButton: "bg-sky-500 text-white hover:bg-sky-600 active:bg-sky-700",
    primaryButtonDisabled: "disabled:bg-slate-300",
    dangerButton:
      "border border-rose-100 bg-rose-50 text-rose-600 hover:bg-rose-100 active:bg-rose-200",
    highlightSurface: "bg-gradient-to-br from-sky-50 to-white",
    highlightRing: "ring-2 ring-sky-300",
    highlightLabel: "text-sky-600",
    footerText: "text-slate-400",
    switcherTrack: "bg-white ring-1 ring-slate-200",
    switcherActive: "bg-sky-500 text-white shadow",
    switcherInactive: "text-slate-500 hover:text-slate-700",
  },
  night: {
    body:
      "bg-gradient-to-br from-cyan-100/80 via-sky-50 to-emerald-50 text-slate-800",
    headingText: "text-slate-800",
    subText: "text-slate-600",
    mutedText: "text-slate-500",
    surface: "bg-white/90 backdrop-blur-sm",
    surfaceRing: "ring-1 ring-sky-100/80",
    surfaceCompleted: "border-teal-100/90 bg-sky-50/60",
    itemBorder: "border-teal-100/80 bg-white/85 backdrop-blur-sm",
    input:
      "border border-sky-200/90 bg-white text-slate-800 placeholder:text-slate-400",
    inputFocus: "focus:border-teal-400 focus:ring-2 focus:ring-teal-200",
    primaryButton:
      "bg-teal-500 text-white hover:bg-teal-600 active:bg-teal-700",
    primaryButtonDisabled: "disabled:bg-slate-300 disabled:text-slate-500",
    dangerButton:
      "border border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100 active:bg-rose-200",
    highlightSurface:
      "bg-gradient-to-br from-sky-50 via-white to-emerald-50",
    highlightRing: "ring-2 ring-teal-200/90",
    highlightLabel: "text-teal-700",
    footerText: "text-slate-500",
    switcherTrack: "bg-white/90 ring-1 ring-sky-100",
    switcherActive: "bg-teal-500 text-white shadow",
    switcherInactive: "text-slate-600 hover:text-slate-800",
  },
  holiday: {
    body: "bg-amber-50 text-stone-800",
    headingText: "text-stone-800",
    subText: "text-stone-500",
    mutedText: "text-stone-400",
    surface: "bg-white",
    surfaceRing: "ring-1 ring-amber-100",
    surfaceCompleted: "bg-amber-50 border-amber-200",
    itemBorder: "border-amber-200 bg-white",
    input:
      "border border-amber-200 bg-white text-stone-900 placeholder:text-stone-400",
    inputFocus: "focus:border-rose-400 focus:ring-2 focus:ring-rose-200",
    primaryButton: "bg-rose-500 text-white hover:bg-rose-600 active:bg-rose-700",
    primaryButtonDisabled: "disabled:bg-stone-300",
    dangerButton:
      "border border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100 active:bg-rose-200",
    highlightSurface: "bg-gradient-to-br from-rose-50 to-amber-50",
    highlightRing: "ring-2 ring-rose-300",
    highlightLabel: "text-rose-600",
    footerText: "text-stone-400",
    switcherTrack: "bg-white ring-1 ring-amber-200",
    switcherActive: "bg-rose-500 text-white shadow",
    switcherInactive: "text-stone-500 hover:text-stone-700",
  },
};

type CategoryStyle = {
  badge: string;
  dot: string;
  label: string;
};

const CATEGORY_STYLES_LIGHT: Record<Category, CategoryStyle> = {
  work: {
    badge: "bg-sky-100 text-sky-700 ring-1 ring-sky-200",
    dot: "bg-sky-500",
    label: "仕事",
  },
  study: {
    badge: "bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200",
    dot: "bg-emerald-500",
    label: "勉強",
  },
  house: {
    badge: "bg-violet-100 text-violet-700 ring-1 ring-violet-200",
    dot: "bg-violet-500",
    label: "家事",
  },
  shopping: {
    badge: "bg-amber-100 text-amber-700 ring-1 ring-amber-200",
    dot: "bg-amber-500",
    label: "買い物",
  },
  other: {
    badge: "bg-slate-100 text-slate-600 ring-1 ring-slate-200",
    dot: "bg-slate-400",
    label: "その他",
  },
};

export function getCategoryStyle(category: Category): CategoryStyle {
  return CATEGORY_STYLES_LIGHT[category];
}
