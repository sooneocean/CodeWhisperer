export type ExoFrameMode = "draft" | "execute" | "review";

export interface ExoFrameInput {
  task: string;
  context: Record<string, unknown>;
  constraints: string[];
  files: string[];
  mode: ExoFrameMode;
}

export interface ExoFrameResult {
  status: "success" | "failed" | "partial";
  summary: string;
  outputs: string[];
  logs: string[];
  nextActions: string[];
}
