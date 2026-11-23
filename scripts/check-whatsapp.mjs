/**
 * Falha o build se o fallback de WhatsApp for vazio, "#" ou placeholder óbvio.
 * Lê src/lib/cms/fallback.ts (sem rede).
 */
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const source = readFileSync(join(root, 'src/lib/cms/fallback.ts'), 'utf8')
const match = source.match(
  /key:\s*'whatsapp_url',\s*url:\s*'([^']*)'/
)
const url = match?.[1]?.trim() ?? ''

const blocked = [
  !url,
  url === '#',
  /placeholder/i.test(url),
  /example\.com/i.test(url),
  /wa\.me\/000/i.test(url),
  /chat\.whatsapp\.com\/XXXX/i.test(url)
]

if (blocked.some(Boolean)) {
  console.error(
    `check-whatsapp: URL inválida ou placeholder (${url || '(vazia)'}). Atualize FALLBACK_LINKS.whatsapp_url.`
  )
  process.exit(1)
}

console.log(`check-whatsapp: ok (${url})`)
