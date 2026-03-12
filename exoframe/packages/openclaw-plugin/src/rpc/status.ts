import type { ExoFrameStatusRequest } from "../tools/exoframe_status.js";
import { handleExoFrameStatus } from "../tools/exoframe_status.js";

export async function exoframeStatusRpc(params: ExoFrameStatusRequest) {
  return handleExoFrameStatus(params);
}
