import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

const ROOT = process.cwd();
const envDir = process.env.MAKEFUN_OUTPUT_DIR;
const outDir = envDir
  ? isAbsolute(envDir)
    ? envDir
    : resolve(ROOT, envDir)
  : join(ROOT, "out");

const ROAST =
  "The README promises a one-command setup, but the real setup is three env files, a dead wiki link, and an .env.example that stopped telling the truth in 2023.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ROAST, "utf8");
