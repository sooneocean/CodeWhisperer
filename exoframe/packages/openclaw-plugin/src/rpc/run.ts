import type { ExoFramePluginConfig, ExoFrameRunRequest } from "../tools/exoframe_run.js";
import { handleExoFrameRun } from "../tools/exoframe_run.js";

export async function exoframeRunRpc(params: ExoFrameRunRequest, config: ExoFramePluginConfig) {
  return handleExoFrameRun(params, config);
}
