import { spawn } from "node:child_process";

import { readAppUrlFromToml } from "../config/app-url.js";

const appUrl = readAppUrlFromToml();
const tunnelUrl = `${appUrl}:8990`;
const command = process.platform === "win32" ? "shopify.cmd" : "shopify";
const child = spawn(command, ["app", "dev", `--tunnel-url=${tunnelUrl}`], {
  stdio: "inherit",
});

child.on("exit", (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }

  process.exit(code ?? 0);
});
