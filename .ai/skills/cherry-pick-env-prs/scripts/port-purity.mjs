#!/usr/bin/env node
// Port purity gate: every line the port adds or removes must be a line the source PR(s) added or removed.
//
// A port to an environment branch is correct when its diff is a subset of the source PR's diff. Two
// failure modes break that, and both reached review on core#9255:
//   EXTRA_DEL — the port deletes a line the source PR never deleted. Almost always env-only code
//               (Crefaz V2 on production-server) lost by resolving a conflict with main's side.
//   EXTRA_ADD — the port adds a line the source PR never added. Either a dependency that is really
//               needed (justify it) or another main PR's work riding along (githubBoardCallback,
//               the beviConsortium → beviConsorcio rename).
//
// Ignored as cosmetic, and counted: REFLOWED (prettier broke or joined the line differently, or
// changed quote style) and MOVED (the same line leaves and comes back in the same file).
//
// Usage (from the hub root; --repo defaults to the current directory):
//   node .ai/skills/cherry-pick-env-prs/scripts/port-purity.mjs --repo <clone> \
//     --base origin/<ambiente> --source <mergeSha>[,<mergeSha>...] [--head HEAD] [--json]
//
// --source takes the merge commit of every main PR being ported (stacked fixes included). Each one is
// diffed against its first parent, the same delta `git cherry-pick -m 1` applies.
// Exit code: 0 = pure, 1 = extra lines found, 2 = usage / git error.

import { execFileSync } from 'node:child_process'

const args = process.argv.slice(2)
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`)
  return i === -1 ? fallback : args[i + 1]
}
const base = opt('base')
const head = opt('head', 'HEAD')
const sources = (opt('source') || '')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean)
const asJson = args.includes('--json')
const repo = opt('repo', process.cwd())

if (!base || sources.length === 0) {
  console.error('usage: port-purity.mjs [--repo <clone>] --base origin/<ambiente> --source <mergeSha>[,<mergeSha>] [--head HEAD] [--json]')
  process.exit(2)
}

const git = (...a) => {
  try {
    return execFileSync('git', a, { cwd: repo, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 })
  } catch (e) {
    console.error(`git ${a.join(' ')} failed: ${e.stderr || e.message}`)
    process.exit(2)
  }
}

const norm = (line) => line.replace(/\s+/g, ' ').trim()
// Punctuation-only lines (`})`, `]),`, `) {`, `*/`) carry no meaning on their own: matching them is noise.
const isTrivial = (n) => !/[\p{L}\p{N}_$'"`]/u.test(n)
// Whitespace, separators and quote style are what prettier changes between branches.
const squash = (s) => s.replace(/[\s,;]+/g, '').replace(/"/g, "'")

const emptyFile = () => ({ lines: { add: [], del: [] } })

// Parses a unified diff into Map<path, { lines: { add: string[], del: string[] } }>, in file order.
function parseDiff(text) {
  const files = new Map()
  let cur = null
  const open = (p) => {
    cur = files.get(p) || emptyFile()
    files.set(p, cur)
  }
  for (const line of text.split('\n')) {
    if (line.startsWith('diff --git ')) {
      cur = null
      continue
    }
    if (line.startsWith('--- ')) {
      // a deleted file only names its old path here ("+++ /dev/null" follows)
      const p = line.slice(4).replace(/^a\//, '')
      if (p !== '/dev/null') open(p)
      continue
    }
    if (line.startsWith('+++ ')) {
      const p = line.slice(4).replace(/^b\//, '')
      if (p !== '/dev/null') open(p)
      continue
    }
    if (!cur) continue
    if (line[0] === '+') cur.lines.add.push(line.slice(1))
    else if (line[0] === '-') cur.lines.del.push(line.slice(1))
  }
  return files
}

const countBy = (list, key) => list.reduce((m, l) => m.set(key(l), (m.get(key(l)) || 0) + 1), new Map())

const DIFF_FLAGS = ['--no-color', '--no-ext-diff', '-U0', '--no-renames']

// Source delta: union of every ported merge commit against its first parent.
const source = new Map()
for (const sha of sources) {
  const parents = git('rev-list', '--parents', '-n', '1', sha).trim().split(' ')
  const parent = parents.length > 2 ? `${sha}^1` : `${sha}^`
  for (const [file, d] of parseDiff(git('diff', ...DIFF_FLAGS, parent, sha))) {
    const acc = source.get(file) || emptyFile()
    acc.lines.add.push(...d.lines.add)
    acc.lines.del.push(...d.lines.del)
    source.set(file, acc)
  }
}
// Path-independent pool, so a file the port placed elsewhere is still matched line by line.
const pool = { add: [...source.values()].flatMap((f) => f.lines.add), del: [...source.values()].flatMap((f) => f.lines.del) }

// Port delta: what the PR against the environment branch actually shows.
const port = parseDiff(git('diff', ...DIFF_FLAGS, `${base}...${head}`))

const report = []
let reflowTotal = 0
let movedTotal = 0
for (const [file, d] of port) {
  const src = source.get(file)
  const entry = { file, onlyInPort: !src, extraAdd: [], extraDel: [], reflowed: 0, moved: 0 }
  for (const k of ['add', 'del']) {
    const srcLines = src ? src.lines[k] : pool[k]
    const budget = countBy(srcLines, norm)
    const extra = []
    for (const raw of d.lines[k]) {
      const n = norm(raw)
      if (isTrivial(n)) continue
      const left = budget.get(n) || 0
      if (left > 0) budget.set(n, left - 1)
      else extra.push(raw)
    }
    // Reflow: found inside the squashed source text, where lines prettier joined read as one run.
    const text = srcLines.map(squash).join('')
    const kept = extra.filter((l) => {
      const s = squash(l)
      return !(s.length >= 3 && text.includes(s))
    })
    entry.reflowed += extra.length - kept.length
    if (k === 'add') entry.extraAdd = kept
    else entry.extraDel = kept
  }
  // Move: identical line both removed and added in this file — reordering, not content.
  const adds = countBy(entry.extraAdd, norm)
  const cancel = new Map()
  for (const [n, c] of countBy(entry.extraDel, norm)) if (adds.has(n)) cancel.set(n, Math.min(c, adds.get(n)))
  const dropCancelled = (list) => {
    const left = new Map(cancel)
    return list.filter((l) => {
      const c = left.get(norm(l)) || 0
      if (!c) return true
      left.set(norm(l), c - 1)
      return false
    })
  }
  entry.moved = [...cancel.values()].reduce((s, c) => s + c, 0)
  entry.extraAdd = dropCancelled(entry.extraAdd)
  entry.extraDel = dropCancelled(entry.extraDel)

  reflowTotal += entry.reflowed
  movedTotal += entry.moved
  if (entry.extraAdd.length || entry.extraDel.length) report.push(entry)
}

const missing = [...source.keys()].filter((f) => !port.has(f))
const totals = {
  extraDel: report.reduce((s, e) => s + e.extraDel.length, 0),
  extraAdd: report.reduce((s, e) => s + e.extraAdd.length, 0),
  onlyInPort: report.filter((e) => e.onlyInPort).length,
  missingFromPort: missing.length,
  reflowed: reflowTotal,
  moved: movedTotal,
}

if (asJson) {
  console.log(JSON.stringify({ base, head, sources, totals, files: report, missingFromPort: missing }, null, 2))
} else {
  const MAX = 12
  console.log(`port-purity  base=${base}  head=${head}  source=${sources.join(',')}`)
  console.log(`EXTRA_DEL=${totals.extraDel}  EXTRA_ADD=${totals.extraAdd}  ONLY_IN_PORT=${totals.onlyInPort}  MISSING_FROM_PORT=${totals.missingFromPort}`)
  console.log(`ignored as cosmetic: REFLOWED=${totals.reflowed}  MOVED=${totals.moved}\n`)
  report.sort((a, b) => b.extraDel.length - a.extraDel.length || b.extraAdd.length - a.extraAdd.length)
  for (const e of report) {
    console.log(`## ${e.file}${e.onlyInPort ? '  [ONLY_IN_PORT]' : ''}  -${e.extraDel.length} +${e.extraAdd.length}`)
    for (const l of e.extraDel.slice(0, MAX)) console.log(`  EXTRA_DEL  ${l.trim()}`)
    if (e.extraDel.length > MAX) console.log(`  ... +${e.extraDel.length - MAX} more EXTRA_DEL`)
    for (const l of e.extraAdd.slice(0, MAX)) console.log(`  EXTRA_ADD  ${l.trim()}`)
    if (e.extraAdd.length > MAX) console.log(`  ... +${e.extraAdd.length - MAX} more EXTRA_ADD`)
  }
  if (missing.length) {
    console.log('\n## MISSING_FROM_PORT (source PR touched it, the port did not — fine only if the base already has it)')
    for (const f of missing) console.log(`  ${f}`)
  }
  console.log(report.length ? '\nVERDICT: impure — remove or justify every EXTRA_* line before push' : '\nVERDICT: pure')
}
process.exit(report.length ? 1 : 0)
