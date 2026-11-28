#!/usr/bin/env node
/**
 * Build and publish the .cn site.
 *
 * Steps: pull live content from Directus, build for the cn target, upload the
 * archive, atomically swap the site directory on onixbyte.cn, then verify the
 * public homepage. Fails before swapping if any step fails.
 *
 * Environment overrides:
 *   DEPLOY_HOST        default onixbyte.cn
 *   DEPLOY_USER        default root
 *   DEPLOY_PATH        default /var/httpd/onixbyte
 *   DEPLOY_KEY         default ~/.ssh/id_ed25519
 *   VITE_CONTACT_ENDPOINT  default https://directus.onixbyte.cn/api/contact
 */

import { spawnSync } from "node:child_process"
import { existsSync, mkdtempSync, rmSync } from "node:fs"
import { homedir, tmpdir } from "node:os"
import { join } from "node:path"

const host = process.env.DEPLOY_HOST ?? "onixbyte.cn"
const user = process.env.DEPLOY_USER ?? "root"
const sitePath = process.env.DEPLOY_PATH ?? "/var/httpd/onixbyte"
const keyPath = process.env.DEPLOY_KEY ?? join(homedir(), ".ssh", "id_ed25519")
const contactEndpoint =
  process.env.VITE_CONTACT_ENDPOINT ?? "https://directus.onixbyte.cn/api/contact"
const isWindows = process.platform === "win32"

const stamp = new Date().toISOString().replace(/[-:]/g, "").replace("T", "-").slice(0, 15)
const archiveName = `onixbyte-cn-${stamp}.tar.gz`

function run(command, args, options = {}) {
  console.log(`\n$ ${command} ${args.join(" ")}`)
  const result = spawnSync(command, args, {
    stdio: "inherit",
    ...options,
  })
  if (result.error) throw result.error
  if (result.status !== 0) {
    throw new Error(`${command} exited with status ${result.status}`)
  }
}

function runWithInput(command, args, input) {
  console.log(`\n$ ${command} ${args.join(" ")}`)
  const result = spawnSync(command, args, {
    input,
    stdio: ["pipe", "inherit", "inherit"],
  })
  if (result.error) throw result.error
  if (result.status !== 0) {
    throw new Error(`${command} exited with status ${result.status}`)
  }
}

function runPnpm(args, env) {
  if (isWindows) {
    run(`pnpm ${args.join(" ")}`, [], { shell: true, env })
  } else {
    run("pnpm", args, { env })
  }
}

async function main() {
  const tempDir = mkdtempSync(join(tmpdir(), "onixbyte-deploy-"))
  const archivePath = join(tempDir, archiveName)

  try {
    run(process.execPath, ["--env-file-if-exists=.env", "scripts/pull-content.mjs"], {
      env: { ...process.env, CONTENT_SOURCE: "live" },
    })

    runPnpm(["build:cn"], {
      ...process.env,
      VITE_CONTACT_ENDPOINT: contactEndpoint,
    })

    if (!existsSync("dist/index.html")) {
      throw new Error("dist/index.html was not produced by the cn build")
    }

    const tarArgs = ["-czf", archivePath, "-C", "dist", "."]
    if (isWindows) tarArgs.unshift("--force-local")
    run("tar", tarArgs)

    run("scp", [
      "-i",
      keyPath,
      "-o",
      "BatchMode=yes",
      archivePath,
      `${user}@${host}:/tmp/${archiveName}`,
    ])

    const remoteScript = `set -e
ts="${stamp}"
site='${sitePath}'
new="$site.new.$ts"
mkdir -p "$new"
tar -xzf '/tmp/${archiveName}' -C "$new"
test -f "$new/index.html"
chown -R root:caddy "$new"
find "$new" -type d -exec chmod 755 {} +
find "$new" -type f -exec chmod 644 {} +
mv "$site" "$site.bak-$ts"
mv "$new" "$site"
rm -f '/tmp/${archiveName}'
echo "deployed $ts"`

    runWithInput(
      "ssh",
      ["-i", keyPath, "-o", "BatchMode=yes", `${user}@${host}`, "bash", "-s", "--", stamp],
      remoteScript
    )

    const response = await fetch("https://onixbyte.cn/", {
      signal: AbortSignal.timeout(20_000),
    })
    if (!response.ok) {
      throw new Error(`Public verification failed with HTTP ${response.status}`)
    }
    const html = await response.text()
    if (!html.includes('data-astryx-theme="onixbyte"')) {
      throw new Error("Public verification did not find the expected Astryx theme marker")
    }

    console.log(`\nDeployed https://onixbyte.cn (backup: ${sitePath}.bak-${stamp})`)
  } finally {
    rmSync(tempDir, { recursive: true, force: true })
  }
}

main().catch((error) => {
  console.error(`\nDeploy failed: ${error.message}`)
  process.exitCode = 1
})
