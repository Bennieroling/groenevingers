import { chmodSync, existsSync } from "node:fs"
import { resolve } from "node:path"
import { spawnSync } from "node:child_process"

const projectRoot = process.cwd()
const gitDir = resolve(projectRoot, ".git")
const preCommitHook = resolve(projectRoot, ".githooks/pre-commit")

if (!existsSync(gitDir)) {
  console.error("Git is not initialized yet. Run `npm run repo:init` or `git init` first.")
  process.exit(1)
}

chmodSync(preCommitHook, 0o755)

const result = spawnSync("git", ["config", "core.hooksPath", ".githooks"], {
  cwd: projectRoot,
  stdio: "inherit",
})

if (result.status !== 0) {
  process.exit(result.status ?? 1)
}

console.log("Git hooks are installed from .githooks.")
