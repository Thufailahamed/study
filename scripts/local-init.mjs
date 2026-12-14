import { randomBytes } from "node:crypto";
import { writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

const file = new URL("../apps/api/.dev.vars", import.meta.url);
try {
  writeFileSync(file, `BETTER_AUTH_SECRET=${randomBytes(32).toString("hex")}\n`, { flag: "wx", mode: 0o600 });
} catch (error) {
  if (error.code !== "EEXIST") throw error;
}
execFileSync("pnpm", ["db:migrate"], { stdio: "inherit" });
execFileSync("pnpm", ["db:seed"], { stdio: "inherit" });

execFileSync("pnpm", [
  "--filter","@study/api","exec","wrangler","r2","object","put","study-resources-local/demo/physics-motion.txt",
  "--local","--content-type","text/plain","--file","../../infrastructure/templates/physics-motion.txt",
], { stdio: "inherit" });

execFileSync("pnpm", ["db:import:al"], { stdio: "inherit" });
