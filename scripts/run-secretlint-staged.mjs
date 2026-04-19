import { spawnSync } from "node:child_process"
import { basename } from "node:path"

const stagedFilesResult = spawnSync("git", ["diff", "--cached", "--name-only", "--diff-filter=ACMR"], {
  encoding: "utf8",
})

if (stagedFilesResult.status !== 0) {
  process.exit(stagedFilesResult.status ?? 1)
}

const files = stagedFilesResult.stdout
  .split("\n")
  .map((file) => file.trim())
  .filter(Boolean)

if (files.length === 0) {
  process.exit(0)
}

const ENV_FILE_ALLOWLIST = new Set([".env.example", ".env.sample", ".env.template"])
const envFileBlocked = files.filter((file) => {
  const name = basename(file)
  return /^\.env(\..+)?$/.test(name) && !ENV_FILE_ALLOWLIST.has(name)
})

if (envFileBlocked.length > 0) {
  console.error("Refusing to commit environment files (may contain secrets):")
  for (const file of envFileBlocked) {
    console.error(`  - ${file}`)
  }
  console.error(
    "\nIf this is a template, rename to one of: .env.example, .env.sample, .env.template.\n" +
      "Otherwise, run: git reset HEAD <file> && echo '<file>' >> .gitignore",
  )
  process.exit(1)
}

const lintResult = spawnSync("npx", ["--no-install", "secretlint", "--maskSecrets", ...files], {
  stdio: "inherit",
})

process.exit(lintResult.status ?? 1)
