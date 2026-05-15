import type { NightShiftPhase, Todo } from "./types";

/** localStorage 互換：未設定タスクは 1日目（入り）として扱う */
export function getEffectiveNightPhase(todo: Todo): NightShiftPhase {
  return todo.nightPhase ?? "entry";
}
