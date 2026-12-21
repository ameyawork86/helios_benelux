// Cross-platform optimized local preview; keep dev's compiler/cache separate.
const path = require("node:path");
const { spawnSync, spawn } = require("node:child_process");
const net = require("node:net");
const app = path.resolve(__dirname, "..");
const next = require.resolve("next/dist/bin/next");
const env = { ...process.env, NEXT_DIST_DIR: ".next-preview", NEXT_TELEMETRY_DISABLED: "1" };
const probe = net.createServer();
probe.once("error", () => {
  console.error("Port 3003 is already in use. Stop the current server before running pnpm preview.");
  process.exitCode = 1;
});
probe.listen(3003, "localhost", () => probe.close(() => {
  const build = spawnSync(process.execPath, [next, "build"], { cwd: app, env, stdio: "inherit" });
  if (build.status !== 0) process.exit(build.status ?? 1);
  const server = spawn(process.execPath, [next, "start", "--hostname", "localhost", "--port", "3003"], { cwd: app, env, stdio: "inherit" });
  for (const signal of ["SIGINT", "SIGTERM"]) process.on(signal, () => server.kill(signal));
  server.on("error", (error) => { console.error(error.message); process.exitCode = 1; });
  server.on("exit", (code) => { process.exitCode = code ?? 0; });
}));
