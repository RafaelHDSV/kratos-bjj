#!/usr/bin/env node
// discover-sources.mjs — inventory the markdown a wiki build would draw from.
//
// Adapted from scripts/discover-sources.{sh,ps1} of abertanha/md-to-wiki-docs-skills (MIT).
// Changes from upstream: one Node file instead of a .sh/.ps1 pair; scans any directory tree
// rather than assuming the four fixed `.specs/` buckets, because most repos here do not use
// that layout; reports size and modification date, which is what decides whether a file is
// stale enough to leave out.
//
// Node stdlib only. No npm install.
//
// Usage:
//   node discover-sources.mjs [dir...] [--json] [--max-depth N]
//   node discover-sources.mjs .specs docs
//
// Default directories: .specs, docs
// Ignored always: node_modules, .git, dist, build, .next, coverage, and any dotted folder
//   other than the ones passed explicitly.

import { readdir, stat } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { join, relative, basename } from 'node:path'

const IGNORED = new Set(['node_modules', '.git', 'dist', 'build', '.next', 'coverage', 'out', 'vendor'])

function parseArgs(argv) {
  const dirs = []
  let json = false
  let maxDepth = 4

  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--json') json = true
    else if (argv[i] === '--max-depth') maxDepth = Number(argv[++i]) || 4
    else dirs.push(argv[i])
  }

  return { dirs: dirs.length ? dirs : ['.specs', 'docs'], json, maxDepth }
}

async function walk(dir, root, depth, maxDepth, out) {
  if (depth > maxDepth) return

  let entries
  try {
    entries = await readdir(dir, { withFileTypes: true })
  } catch {
    return
  }

  for (const entry of entries) {
    const full = join(dir, entry.name)

    if (entry.isDirectory()) {
      if (IGNORED.has(entry.name) || (entry.name.startsWith('.') && depth > 0)) continue
      await walk(full, root, depth + 1, maxDepth, out)
      continue
    }

    if (!entry.isFile() || !/\.mdx?$/i.test(entry.name)) continue

    const info = await stat(full)
    const group = relative(root, dir) || '.'
    out.push({
      path: full.replace(/\\/g, '/'),
      group: group.replace(/\\/g, '/'),
      name: entry.name,
      bytes: info.size,
      modified: info.mtime.toISOString().slice(0, 10),
    })
  }
}

function daysSince(iso) {
  return Math.round((Date.now() - Date.parse(iso)) / 86400000)
}

async function main() {
  const { dirs, json, maxDepth } = parseArgs(process.argv.slice(2))
  const files = []
  const missing = []

  for (const dir of dirs) {
    if (!existsSync(dir)) {
      missing.push(dir)
      continue
    }
    await walk(dir, dir, 0, maxDepth, files)
  }

  if (json) {
    console.log(JSON.stringify({ dirs, missing, count: files.length, files }, null, 2))
    return
  }

  if (missing.length) {
    console.log(`Not found (skipped): ${missing.join(', ')}`)
    console.log('')
  }

  if (!files.length) {
    console.log('No markdown found. Ask the user where the sources are.')
    return
  }

  const byGroup = new Map()
  for (const f of files) {
    if (!byGroup.has(f.group)) byGroup.set(f.group, [])
    byGroup.get(f.group).push(f)
  }

  const totalKb = Math.round(files.reduce((a, f) => a + f.bytes, 0) / 1024)
  console.log(`${files.length} markdown file(s), ~${totalKb} KB, in ${byGroup.size} group(s)`)
  console.log('')

  for (const [group, groupFiles] of [...byGroup].sort()) {
    const kb = Math.round(groupFiles.reduce((a, f) => a + f.bytes, 0) / 1024)
    console.log(`  ${group}/  — ${groupFiles.length} file(s), ~${kb} KB`)
    for (const f of groupFiles.sort((a, b) => a.name.localeCompare(b.name))) {
      const age = daysSince(f.modified)
      const staleness = age > 180 ? `  ⚠ ${age}d old` : ''
      console.log(`      ${f.name}  (${Math.max(1, Math.round(f.bytes / 1024))} KB, ${f.modified})${staleness}`)
    }
  }

  const stale = files.filter((f) => daysSince(f.modified) > 180)
  if (stale.length) {
    console.log('')
    console.log(`${stale.length} file(s) not touched in 180+ days — confirm with the user before including them.`)
  }
}

main().catch((err) => {
  console.error(`ERROR: ${err.message}`)
  process.exit(1)
})
