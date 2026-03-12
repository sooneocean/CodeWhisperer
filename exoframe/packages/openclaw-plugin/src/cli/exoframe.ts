declare const process: {
  argv: string[];
  exitCode?: number;
};
declare const console: {
  log: (...args: unknown[]) => void;
  error: (...args: unknown[]) => void;
};

import { run, type ExoFrameMode } from "@dexter/exoframe-core";

function parseArg(name: string): string | undefined {
  const marker = `--${name}=`;
  const item = process.argv.find((arg) => arg.startsWith(marker));
  return item ? item.slice(marker.length) : undefined;
}

function parseMode(input: string | undefined): ExoFrameMode | undefined {
  if (!input) return undefined;
  if (input === "draft" || input === "execute" || input === "review") {
    return input;
  }
  throw new Error(`Invalid mode: ${input}`);
}

async function main(): Promise<void> {
  const task = parseArg("task") ?? process.argv[2];
  const mode = parseMode(parseArg("mode")) ?? "execute";

  if (!task) {
    throw new Error("Usage: node dist/cli/exoframe.js --task='your task' [--mode=draft|execute|review]");
  }

  const result = await run({ task, mode, context: {}, constraints: [], files: [] });

  console.log("ExoFrame CLI Result");
  console.log("-------------------");
  console.log(`Status: ${result.status}`);
  console.log(`Summary: ${result.summary}`);
  console.log("Outputs:");
  for (const output of result.outputs) {
    console.log(`- ${output}`);
  }
  console.log("Next Actions:");
  for (const action of result.nextActions) {
    console.log(`- ${action}`);
  }
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
