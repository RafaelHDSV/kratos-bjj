#!/usr/bin/env node
/**
 * Gera robots.txt e sitemap.xml a partir da URL pública canônica.
 * Uso: node scripts/write-seo-files.mjs [baseUrl] [outDir]
 * Default: VITE_PUBLIC_URL ou https://kratos-bjj.vercel.app → public/
 */
import fs from 'node:fs'
import path from 'node:path'

const FALLBACK = 'https://kratos-bjj.vercel.app'
const base = (process.argv[2] || process.env.VITE_PUBLIC_URL || FALLBACK)
  .trim()
  .replace(/\/+$/, '')
const outDir = process.argv[3] || 'public'

if (!/^https:\/\//i.test(base)) {
  console.error(`write-seo-files: URL inválida (${base}). Use https://…`)
  process.exit(1)
}

const robots = `User-agent: *
Allow: /
Disallow: /login
Disallow: /admin

Sitemap: ${base}/sitemap.xml
`

const pages = ['/', '/privacidade', '/termos']
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${base}${p === '/' ? '/' : p}</loc></url>`).join('\n')}
</urlset>
`

fs.mkdirSync(outDir, { recursive: true })
fs.writeFileSync(path.join(outDir, 'robots.txt'), robots)
fs.writeFileSync(path.join(outDir, 'sitemap.xml'), sitemap)
console.log(`write-seo-files: ok → ${outDir} (${base})`)
