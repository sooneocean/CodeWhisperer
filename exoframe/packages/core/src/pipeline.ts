import type { ExoFrameInput, ExoFrameResult } from "./types.js";
import { validateInput } from "./validators.js";

export interface ExoFrameStep {
  id: string;
  description: string;
}

export interface ExecutionRawResult {
  status: ExoFrameResult["status"];
  logs: string[];
  outputs: string[];
}

export function plan(input: ExoFrameInput): ExoFrameStep[] {
  const steps: ExoFrameStep[] = [
    { id: "analyze", description: `Analyze task: ${input.task}` },
    { id: "apply-constraints", description: `Apply ${input.constraints.length} constraints` },
    { id: "produce-output", description: `Produce outputs for mode=${input.mode}` }
  ];

  if (input.files.length > 0) {
    steps.push({ id: "inspect-files", description: `Inspect ${input.files.length} referenced files` });
  }

  return steps;
}

export async function execute(
  steps: ExoFrameStep[],
  input: ExoFrameInput
): Promise<ExecutionRawResult> {
  // Placeholder execution loop. This is where a real executor/runtime adapter
  // can be integrated later (e.g. sandboxed runners, task queues, remote workers).
  const logs = steps.map((step, index) => `[${index + 1}/${steps.length}] ${step.description}`);

  const outputs = [
    `Task: ${input.task}`,
    `Mode: ${input.mode}`,
    `Context keys: ${Object.keys(input.context).join(", ") || "none"}`
  ];

  return {
    status: "success",
    logs,
    outputs
  };
}

export function verify(raw: ExecutionRawResult, input: ExoFrameInput): ExoFrameResult {
  const summary = `ExoFrame completed task "${input.task}" in ${input.mode} mode with ${raw.outputs.length} outputs.`;

  return {
    status: raw.status,
    summary,
    outputs: raw.outputs,
    logs: raw.logs,
    nextActions:
      input.mode === "draft"
        ? ["Review draft plan before execution"]
        : ["Inspect outputs", "Persist artifacts if needed"]
  };
}

export async function run(input: Partial<ExoFrameInput>): Promise<ExoFrameResult> {
  const sanitized = validateInput(input);
  const steps = plan(sanitized);
  const raw = await execute(steps, sanitized);
  return verify(raw, sanitized);
}
