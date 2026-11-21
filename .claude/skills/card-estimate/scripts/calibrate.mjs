#!/usr/bin/env node
// Read-only measurement of how long AGX board cards really take. Uses `gh api graphql` only.
//
//   node calibrate.mjs cards <n> [<n>...]            cycle + PR size of specific cards (analogs)
//   node calibrate.mjs table [--since YYYY-MM-DD]    medians by type x PR size (default: last 6 months; minutes, run in background)
//
// Window = the one the estimate promises: the card leaves `Tarefa Pendente` (first development status on
// Board Principal #26) -> its FIRST arrival in `Hml Sup (Em Hml)`. Business days, fractional, BRT, national
// holidays excluded. "Net" cycle subtracts waiting statuses (Pausada, Pendente Suporte, back to Tarefa
// Pendente, Para Aprovação). Returns after `Testes Reprovados` that happen after that first arrival do not count.
// "Size" = additions + deletions of the merged PRs that close/connect the card, base main/development only
// (ports to production* branches repeat the same code and merge later, so they are excluded).
import { execFileSync } from 'node:child_process'

const REPO = ['AGX-Software', 'board']
const BOARD = 26
const DEV = new Set(['Em Andamento', 'Revisão de PR', 'Teste Dev (Em Dev)', 'Hml Sup (Em Dev)', 'Liberado Hml', 'Teste Dev (Em Hml)', 'Hml Sup (Em Hml)'])
const END = 'Hml Sup (Em Hml)'
const WAIT = new Set(['Pausada', 'Pendente Suporte', 'Tarefa Pendente', 'Para Aprovação', 'Pendente', 'Em Definição'])
const POST_DEV = new Set(['Revisão de PR', 'Teste Dev (Em Dev)', 'Hml Sup (Em Dev)', 'Liberado Hml', 'Teste Dev (Em Hml)'])
const FEATURE_BASES = new Set(['main', 'master', 'development', 'develop'])
const DEV_TYPES = new Set(['Feature', 'Improvement', 'Integration', 'Legendary Task', 'Specification', 'Task', 'Optimization', 'Code Architecture'])
// National holidays (Carnaval included). Extend every January.
const HOLIDAYS = new Set(['2025-11-20', '2025-12-25', '2026-01-01', '2026-02-16', '2026-02-17', '2026-04-03', '2026-04-21', '2026-05-01',
  '2026-06-04', '2026-09-07', '2026-10-12', '2026-11-02', '2026-11-20', '2026-12-25', '2027-01-01'])

const gql = (query) => {
  for (let i = 0; i < 4; i++) {
    try {
      return JSON.parse(execFileSync('gh', ['api', 'graphql', '-f', `query=${query}`], { encoding: 'utf8', maxBuffer: 1e8, stdio: ['ignore', 'pipe', 'ignore'] }))
    } catch { /* GitHub answers 502 on heavy queries: retry, then give up on the batch */ }
  }
  return null
}

const brt = (iso) => new Date(new Date(iso).getTime() - 3 * 3600e3)
const isBiz = (d) => { const w = d.getUTCDay(); return w !== 0 && w !== 6 && !HOLIDAYS.has(d.toISOString().slice(0, 10)) }
// Fractional business days between two ISO instants.
function businessDays(a, b) {
  let x = brt(a), t = 0
  const e = brt(b)
  while (x < e) {
    const next = new Date(x); next.setUTCHours(24, 0, 0, 0)
    const stop = next < e ? next : e
    if (isBiz(x)) t += (stop - x) / 86400e3
    x = stop
  }
  return t
}

const pct = (arr, p) => {
  if (!arr.length) return NaN
  const s = [...arr].sort((x, y) => x - y)
  const i = p * (s.length - 1), lo = Math.floor(i), hi = Math.ceil(i)
  return s[lo] + (s[hi] - s[lo]) * (i - lo)
}
const fmt = (x) => (Number.isFinite(x) ? x.toFixed(1).replace('.', ',') : '-')

const PR = 'number state mergedAt additions deletions changedFiles baseRefName repository{nameWithOwner}'
const FRAG = `title createdAt closedAt issueType{name}
  ev:timelineItems(first:100,itemTypes:[PROJECT_V2_ITEM_STATUS_CHANGED_EVENT]){nodes{... on ProjectV2ItemStatusChangedEvent{createdAt status project{number}}}}
  pr:timelineItems(first:50,itemTypes:[CROSS_REFERENCED_EVENT,CONNECTED_EVENT]){nodes{__typename
    ... on CrossReferencedEvent{willCloseTarget source{... on PullRequest{${PR}}}}
    ... on ConnectedEvent{subject{... on PullRequest{${PR}}}}}}`

function fetchCards(nums, step = 3) {
  const out = {}
  for (let i = 0; i < nums.length; i += step) {
    const batch = nums.slice(i, i + step)
    const q = `query{repository(owner:"${REPO[0]}",name:"${REPO[1]}"){${batch.map((n) => `i${n}:issue(number:${n}){${FRAG}}`).join(' ')}}}`
    const r = gql(q)?.data?.repository
    if (!r) { console.error(`batch falhou: ${batch.join(',')}`); continue }
    for (const k in r) if (r[k]) out[k.slice(1)] = r[k]
    if (nums.length > 20) process.stderr.write(`\r${Math.min(i + step, nums.length)}/${nums.length}`)
  }
  return out
}

function measure(issue) {
  const events = issue.ev.nodes.filter((e) => e.status && e.project?.number === BOARD).sort((a, b) => (a.createdAt < b.createdAt ? -1 : 1))
  const si = events.findIndex((e) => DEV.has(e.status) && e.status !== END)
  const ei = si < 0 ? -1 : events.findIndex((e, i) => i > si && e.status === END)
  let cycle = null, net = null, dev = null, postDev = null, end = null
  if (ei > 0) {
    end = events[ei].createdAt
    cycle = businessDays(events[si].createdAt, end)
    let wait = 0; dev = 0; postDev = 0
    for (let i = si; i < ei; i++) {
      const d = businessDays(events[i].createdAt, events[i + 1].createdAt)
      if (WAIT.has(events[i].status)) wait += d
      else if (events[i].status === 'Em Andamento') dev += d
      else if (POST_DEV.has(events[i].status)) postDev += d
    }
    net = cycle - wait
  }
  const prs = new Map()
  for (const e of issue.pr.nodes) {
    const p = e.source ?? e.subject
    if (!p?.number || p.state !== 'MERGED') continue
    const strong = e.willCloseTarget === true || e.__typename === 'ConnectedEvent'
    const key = `${p.repository.nameWithOwner}#${p.number}`
    if (!prs.get(key) || strong) prs.set(key, { ...p, strong })
  }
  let list = [...prs.values()]
  if (list.some((p) => p.strong)) list = list.filter((p) => p.strong)
  list = list.filter((p) => FEATURE_BASES.has(p.baseRefName))
  return {
    type: issue.issueType?.name ?? '-',
    started: si >= 0, end, cycle, net, dev, postDev,
    churn: list.length ? list.reduce((s, p) => s + p.additions + p.deletions, 0) : null,
    files: list.reduce((s, p) => s + p.changedFiles, 0),
    repos: new Set(list.map((p) => p.repository.nameWithOwner)).size,
  }
}

const SIZES = ['menos de 400', '400–1.199', '1.200–2.999', '3.000 ou mais']
const size = (churn) => (churn == null ? null : churn < 400 ? SIZES[0] : churn < 1200 ? SIZES[1] : churn < 3000 ? SIZES[2] : SIZES[3])

function modeCards(nums) {
  const data = fetchCards(nums, 3)
  console.log('| Card | Título | Tipo | Ciclo líquido | Em Andamento | Pós-dev | Linhas | Repos |')
  console.log('|---|---|---|---|---|---|---|---|')
  for (const n of nums) {
    if (!data[n]) { console.log(`| #${n} | (não lido) | | | | | | |`); continue }
    const m = measure(data[n])
    const cyc = m.net != null ? fmt(m.net) : m.started ? 'não chegou em Hml Sup (Em Hml)' : 'não saiu de Tarefa Pendente'
    console.log(`| #${n} | ${data[n].title.slice(0, 60)} | ${m.type} | ${cyc} | ${fmt(m.dev)} | ${fmt(m.postDev)} | ${m.churn ?? '-'} | ${m.repos} |`)
  }
}

function exportProject() {
  const q = `query($endCursor:String){organization(login:"AGX-Software"){projectV2(number:${BOARD}){items(first:100,after:$endCursor){pageInfo{hasNextPage endCursor}nodes{
    content{... on Issue{number updatedAt issueType{name} repository{nameWithOwner}}}}}}}}`
  const raw = execFileSync('gh', ['api', 'graphql', '--paginate', '-f', `query=${q}`, '--jq', '.data.organization.projectV2.items.nodes[]'], { encoding: 'utf8', maxBuffer: 1e9 })
  return raw.trim().split('\n').map((l) => JSON.parse(l)).filter((r) => r.content?.number && r.content.repository?.nameWithOwner === REPO.join('/'))
}

function modeTable(since) {
  const sel = exportProject().filter((r) => DEV_TYPES.has(r.content.issueType?.name) && r.content.updatedAt >= since).map((r) => r.content.number)
  console.error(`${sel.length} cards de dev atualizados desde ${since}`)
  const data = fetchCards(sel, 3)
  console.error('')
  // Cycles under ~1h are cards moved in bulk, not work: they would drag the median down.
  const ms = sel.filter((n) => data[n]).map((n) => measure(data[n])).filter((m) => m.end && m.end >= since && m.cycle >= 0.05)
  const row = (label, g) => {
    const a = g.map((m) => m.net)
    console.log(`| ${label} | ${g.length}${g.length < 8 ? ' (amostra pequena)' : ''} | ${fmt(pct(a, .25))} | **${fmt(pct(a, .5))}** | ${fmt(pct(a, .75))} |`)
  }
  console.log(`Amostra: ${ms.length} cards que chegaram em Hml Sup (Em Hml) desde ${since}. Ciclo líquido em dias úteis.\n`)
  console.log('| Tipo · linhas | n | p25 | mediana | p75 |\n|---|---|---|---|---|')
  row('Todos', ms)
  for (const t of ['Improvement', 'Feature']) for (const s of SIZES) {
    const g = ms.filter((m) => m.type === t && size(m.churn) === s)
    if (g.length) row(`${t} · ${s}`, g)
  }
  for (const t of [...new Set(ms.map((m) => m.type))].filter((t) => !['Improvement', 'Feature'].includes(t))) row(`${t} (todos os portes)`, ms.filter((m) => m.type === t))
  console.log('\n| Recorte | n | p25 | mediana | p75 |\n|---|---|---|---|---|')
  for (const k of [1, 2, 3]) row(k < 3 ? `${k} repositório(s)` : '3 ou mais repositórios', ms.filter((m) => (k < 3 ? m.repos === k : m.repos >= 3)))
  const dev = ms.map((m) => m.dev), post = ms.map((m) => m.postDev)
  console.log(`\nEm Andamento: mediana ${fmt(pct(dev, .5))}, p75 ${fmt(pct(dev, .75))}. Pós-dev (revisão de PR, testes, liberação): mediana ${fmt(pct(post, .5))}, p75 ${fmt(pct(post, .75))}.`)
}

const sixMonthsAgo = () => { const d = new Date(); d.setUTCMonth(d.getUTCMonth() - 6); return d.toISOString().slice(0, 10) }
const [mode, ...rest] = process.argv.slice(2)
if (mode === 'cards' && rest.length) modeCards(rest.map(Number).filter(Boolean))
else if (mode === 'table') modeTable(rest.includes('--since') ? rest[rest.indexOf('--since') + 1] : sixMonthsAgo())
else console.error('uso: calibrate.mjs cards <n>... | calibrate.mjs table [--since YYYY-MM-DD]')
