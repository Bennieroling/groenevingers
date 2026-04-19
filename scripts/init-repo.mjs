import { existsSync } from "node:fs"
import { resolve } from "node:path"
import { spawnSync } from "node:child_process"

const projectRoot = process.cwd()
const gitDir = resolve(projectRoot, ".git")

if (!existsSync(gitDir)) {
  const initResult = spawnSync("git", ["init"], {
    cwd: projectRoot,
    stdio: "inherit",
  })

  if (initResult.status !== 0) {
    process.exit(initResult.status ?? 1)
  }
}

const installResult = spawnSync("node", ["scripts/install-git-hooks.mjs"], {
  cwd: projectRoot,
  stdio: "inherit",
})

if (installResult.status !== 0) {
  process.exit(installResult.status ?? 1)
}
