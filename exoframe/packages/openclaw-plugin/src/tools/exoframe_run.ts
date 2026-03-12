import { run, type ExoFrameMode } from "@dexter/exoframe-core";

export interface ExoFramePluginConfig {
  workspaceRoot?: string;
  defaultMode?: ExoFrameMode;
  allowWrite?: boolean;
}

export interface ExoFrameRunRequest {
  task: string;
  context?: Record<string, unknown>;
  constraints?: string[];
  files?: string[];
  mode?: ExoFrameMode;
}

export interface ExoFrameRunResponse {
  ok: boolean;
  summary: string;
  outputs: string[];
  nextActions: string[];
}

export async function handleExoFrameRun(
  request: ExoFrameRunRequest,
  config: ExoFramePluginConfig = {}
): Promise<ExoFrameRunResponse> {
  const mode = request.mode ?? config.defaultMode ?? "execute";

  // Future integration points:
  // 1) Runtime workspace binding by config.workspaceRoot.
  // 2) Durable log persistence and run metadata tracking.
  // 3) Permission guardrails (e.g. write operation checks via config.allowWrite).
  const result = await run({
    task: request.task,
    context: {
      workspaceRoot: config.workspaceRoot,
      allowWrite: config.allowWrite ?? false,
      ...request.context
    },
    constraints: request.constraints ?? [],
    files: request.files ?? [],
    mode
  });

  return {
    ok: result.status !== "failed",
    summary: result.summary,
    outputs: result.outputs,
    nextActions: result.nextActions
  };
}
