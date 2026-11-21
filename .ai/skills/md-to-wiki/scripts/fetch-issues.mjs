#!/usr/bin/env node
// fetch-issues.mjs — resolve GitHub issue/PR references into a local cache.
//
// Adapted from scripts/fetch-issues.{sh,ps1} of abertanha/md-to-wiki-docs-skills (MIT).
// Changes from upstream: one Node file instead of a .sh/.ps1 pair (the hub runs on Windows
// with Git Bash and on Linux); no `jq` dependency; issue-vs-PR resolved in a single call;
// explicit exit status per number so the caller can report failures instead of guessing.
//
// Node stdlib only. No npm install.
//
// Usage:
//   node fetch-issues.mjs <owner/repo> <number> [number...]
//   node fetch-issues.mjs AGX-Software/board 7620 7417
//
// Options:
//   --cache <dir>   where to store the JSON (default: .specs/issues/cache)
//   --refresh       ignore an existing cache entry and re-fetch
//
// Output: one line per number — STATUS|number|title
//   CACHED  already on disk, not re-fetched
//   OK      fetched from GitHub
//   MISSING the number does not exist in that repo
//   AUTH    gh is missing or not authenticated
//   ERROR   anything else (the reason follows the title field)

import { execFile } from 'node:child_process'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { promisify } from 'node:util'

const run = promisify(execFile)

const FIELDS = 'number,title,body,state,url,labels,createdAt,closedAt,comments'

function parseArgs(argv) {
  const positional = []
  let cache = join('.specs', 'issues', 'cache')
  let refresh = false

  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--cache') cache = argv[++i]
    else if (argv[i] === '--refresh') refresh = true
    else positional.push(argv[i])
  }

  const [repo, ...numbers] = positional
  return { repo, numbers, cache, refresh }
}

async function ghAvailable() {
  try {
    await run('gh', ['auth', 'status'], { windowsHide: true })
    return true
  } catch {
    return false
  }
}

// gh needs to know whether it is an issue or a PR, and the caller usually does not.
// Try issue first — it is the common case in a spec — then pr.
async function fetchOne(repo, number) {
  for (const kind of ['issue', 'pr']) {
    try {
      const { stdout } = await run(
        'gh',
        [kind, 'view', String(number), '--repo', repo, '--json', FIELDS],
        { windowsHide: true, maxBuffer: 8 * 1024 * 1024 },
      )
      const data = JSON.parse(stdout)
      if (data && data.number) return { ...data, kind }
    } catch {
      // fall through to the next kind
    }
  }
  return null
}

async function main() {
  const { repo, numbers, cache, refresh } = parseArgs(process.argv.slice(2))

  if (!repo || numbers.length === 0) {
    console.error('Usage: node fetch-issues.mjs <owner/repo> <number> [number...] [--cache <dir>] [--refresh]')
    process.exit(2)
  }
  if (!/^[^/\s]+\/[^/\s]+$/.test(repo)) {
    console.error(`ERROR: "${repo}" is not owner/repo`)
    process.exit(2)
  }

  await mkdir(cache, { recursive: true })

  const haveGh = await ghAvailable()
  let failures = 0

  for (const raw of numbers) {
    const number = String(raw).replace(/^#/, '')
    if (!/^\d+$/.test(number)) {
      console.log(`ERROR|${number}|not a number`)
      failures++
      continue
    }

    const file = join(cache, `${number}.json`)

    if (!refresh && existsSync(file)) {
      try {
        const cached = JSON.parse(await readFile(file, 'utf8'))
        console.log(`CACHED|${number}|${cached.title ?? ''}`)
        continue
      } catch {
        // corrupt cache entry — fall through and re-fetch
      }
    }

    if (!haveGh) {
      console.log(`AUTH|${number}|gh missing or not authenticated`)
      failures++
      continue
    }

    const data = await fetchOne(repo, number)
    if (!data) {
      console.log(`MISSING|${number}|not found in ${repo}`)
      failures++
      continue
    }

    await writeFile(file, JSON.stringify(data, null, 2), 'utf8')
    console.log(`OK|${number}|${data.title}`)
  }

  // Non-zero only when nothing at all resolved — a partial result is still useful,
  // and the caller can see which lines failed.
  process.exit(failures === numbers.length ? 1 : 0)
}

main().catch((err) => {
  console.error(`ERROR: ${err.message}`)
  process.exit(1)
})
