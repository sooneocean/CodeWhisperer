import { exoframeRunRpc } from "./rpc/run.js";
import { exoframeStatusRpc } from "./rpc/status.js";
import { handleExoFrameRun, type ExoFramePluginConfig } from "./tools/exoframe_run.js";
import { handleExoFrameStatus } from "./tools/exoframe_status.js";

interface OpenClawToolRegistry {
  registerTool(name: string, handler: (payload: unknown) => Promise<unknown>): void;
}

interface OpenClawRpcRegistry {
  registerRpc(name: string, handler: (payload: unknown) => Promise<unknown>): void;
}

interface OpenClawCliRegistry {
  registerCli(name: string, entrypoint: string): void;
}

export interface OpenClawLikeApi {
  getConfig?<TConfig extends object = ExoFramePluginConfig>(): TConfig;
  tools?: OpenClawToolRegistry;
  rpc?: OpenClawRpcRegistry;
  cli?: OpenClawCliRegistry;
}

export function registerExoFramePlugin(api: OpenClawLikeApi): void {
  const config = api.getConfig?.<ExoFramePluginConfig>() ?? {};

  api.tools?.registerTool("exoframe_run", async (payload: unknown) =>
    handleExoFrameRun(payload as Parameters<typeof handleExoFrameRun>[0], config)
  );

  api.tools?.registerTool("exoframe_status", async (payload: unknown) =>
    handleExoFrameStatus(payload as Parameters<typeof handleExoFrameStatus>[0])
  );

  api.rpc?.registerRpc("exoframe.run", async (payload: unknown) =>
    exoframeRunRpc(payload as Parameters<typeof exoframeRunRpc>[0], config)
  );

  api.rpc?.registerRpc("exoframe.status", async (payload: unknown) =>
    exoframeStatusRpc(payload as Parameters<typeof exoframeStatusRpc>[0])
  );

  // CLI is optional in some hosts; keep a named entrypoint for future wiring.
  api.cli?.registerCli("exoframe", "dist/cli/exoframe.js");
}

export default registerExoFramePlugin;
