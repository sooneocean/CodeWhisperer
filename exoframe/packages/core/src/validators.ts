import type { ExoFrameInput, ExoFrameMode } from "./types.js";

const FALLBACK_MODE: ExoFrameMode = "execute";

export function validateInput(input: Partial<ExoFrameInput>): ExoFrameInput {
  if (!input.task || input.task.trim().length === 0) {
    throw new Error("ExoFrame input validation failed: task is required.");
  }

  return {
    task: input.task.trim(),
    context: input.context ?? {},
    constraints: input.constraints ?? [],
    files: input.files ?? [],
    mode: input.mode ?? FALLBACK_MODE
  };
}
