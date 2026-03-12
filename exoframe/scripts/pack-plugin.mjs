import { execSync } from "node:child_process";
import path from "node:path";

const pluginDir = path.resolve(process.cwd(), "packages/openclaw-plugin");

console.log(`[exoframe] packing plugin from ${pluginDir}`);
const output = execSync("npm pack", {
  cwd: pluginDir,
  encoding: "utf8"
});

const tarball = output.trim().split("\n").at(-1);
console.log(`[exoframe] created package: ${path.join(pluginDir, tarball ?? "<unknown>")}`);
