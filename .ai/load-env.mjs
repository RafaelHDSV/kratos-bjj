// Load hub IA env vars from <repo>/.ai/.env into process.env (KEY=value lines).
import fs from 'node:fs'
import path from 'node:path'

export function resolveAiEnvPath() {
  let d = process.cwd()
  for (;;) {
    const candidate = path.join(d, '.ai', '.env')
    if (fs.existsSync(candidate)) return candidate
    const parent = path.dirname(d)
    if (parent === d) return path.join(process.cwd(), '.ai', '.env')
    d = parent
  }
}

export function loadAiEnv() {
  const envPath = resolveAiEnvPath()
  if (!fs.existsSync(envPath)) return { path: envPath, loaded: [] }
  const loaded = []
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const eq = trimmed.indexOf('=')
    if (eq <= 0) continue
    const key = trimmed.slice(0, eq).trim()
    let val = trimmed.slice(eq + 1).trim()
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1)
    }
    if (val && process.env[key] === undefined) process.env[key] = val
    if (val) loaded.push(key)
  }
  return { path: envPath, loaded }
}

export function envStatus(keys) {
  const out = {}
  for (const k of keys) out[k] = Boolean(process.env[k]?.trim())
  return out
}
