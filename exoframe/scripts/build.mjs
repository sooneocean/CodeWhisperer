import { execSync } from "node:child_process";

const command = "npm run build --workspaces --if-present";

console.log(`[exoframe] running: ${command}`);
execSync(command, { stdio: "inherit" });
