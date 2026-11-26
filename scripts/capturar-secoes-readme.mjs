#!/usr/bin/env node
/** Viewport captures of mid-page LP sections for README (1440×900, never full-page). */
import { spawn } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const base = process.argv[2] || 'http://localhost:3702'
const saida = process.argv[3] || 'assets/screenshots'
const secoes = [
  { id: 'fundadores', arquivo: 'fundadores-escuro.png' },
  { id: 'horarios', arquivo: 'horarios-escuro.png' },
  { id: 'precos', arquivo: 'precos-escuro.png' }
]

function chromePath() {
  const candidatos = [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    path.join(os.homedir(), 'AppData/Local/Google/Chrome/Application/chrome.exe')
  ]
  const achado = candidatos.find((c) => fs.existsSync(c))
  if (!achado) throw new Error('Chrome não encontrado')
  return achado
}

const espera = (ms) => new Promise((ok) => setTimeout(ok, ms))

async function main() {
  fs.mkdirSync(saida, { recursive: true })
  const perfil = fs.mkdtempSync(path.join(os.tmpdir(), 'capturar-secoes-'))
  const porta = 9400 + Math.floor(Math.random() * 400)
  const chrome = spawn(
    chromePath(),
    [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      `--remote-debugging-port=${porta}`,
      `--user-data-dir=${perfil}`,
      '--window-size=1440,900',
      'about:blank'
    ],
    { stdio: 'ignore' }
  )
  const encerrar = async () => {
    const saiu = new Promise((ok) => chrome.once('exit', ok))
    chrome.kill()
    await Promise.race([saiu, espera(5000)])
    try {
      fs.rmSync(perfil, { recursive: true, force: true, maxRetries: 10, retryDelay: 300 })
    } catch {}
  }

  try {
    let alvo
    for (let i = 0; i < 75 && !alvo; i++) {
      await espera(200)
      try {
        alvo = (
          await (await fetch(`http://127.0.0.1:${porta}/json/list`)).json()
        ).find((item) => item.type === 'page')
      } catch {}
    }
    if (!alvo) throw new Error('Chrome CDP indisponível')

    const ws = new WebSocket(alvo.webSocketDebuggerUrl)
    await new Promise((ok, falha) => {
      ws.addEventListener('open', ok, { once: true })
      ws.addEventListener('error', falha, { once: true })
    })
    let id = 0
    const pendentes = new Map()
    ws.addEventListener('message', (evento) => {
      const msg = JSON.parse(evento.data)
      if (msg.id && pendentes.has(msg.id)) {
        pendentes.get(msg.id)(msg)
        pendentes.delete(msg.id)
      }
    })
    const cdp = (method, params = {}) =>
      new Promise((ok, falha) => {
        const meu = ++id
        pendentes.set(meu, (msg) =>
          msg.error
            ? falha(new Error(`${method}: ${msg.error.message}`))
            : ok(msg.result)
        )
        ws.send(JSON.stringify({ id: meu, method, params }))
      })
    const avaliar = async (expressao) =>
      (
        await cdp('Runtime.evaluate', {
          expression: expressao,
          awaitPromise: true,
          returnByValue: true
        })
      ).result.value

    await cdp('Page.enable')
    await cdp('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false
    })
    await cdp('Emulation.setEmulatedMedia', {
      features: [{ name: 'prefers-color-scheme', value: 'dark' }]
    })
    await cdp('Page.navigate', { url: base.replace(/\/+$/, '') + '/' })
    let pronto = false
    for (let t = 0; t < 60000 && !pronto; t += 250) {
      await espera(250)
      pronto = await avaliar(
        `document.readyState === 'complete' && !!document.querySelector('#fundadores')`
      )
    }
    if (!pronto) throw new Error('LP não carregou #fundadores')
    await avaliar('document.fonts.ready.then(() => true)')
    await espera(800)
    // Instant scroll — CSS scroll-smooth left the previous captures on the hero.
    await avaliar(
      `document.documentElement.style.scrollBehavior = 'auto'; document.body.style.scrollBehavior = 'auto'; true`
    )

    for (const secao of secoes) {
      const info = await avaliar(`(() => {
        const el = document.getElementById(${JSON.stringify(secao.id)});
        if (!el) return { ok: false };
        const top = el.getBoundingClientRect().top + window.scrollY - 72;
        window.scrollTo(0, Math.max(0, top));
        const rect = el.getBoundingClientRect();
        return {
          ok: true,
          scrollY: window.scrollY,
          rectTop: Math.round(rect.top),
          heading: (el.querySelector('h2,h3') || el).textContent.trim().slice(0, 80)
        };
      })()`)
      if (!info?.ok) throw new Error(`Seção #${secao.id} não encontrada`)
      if (info.scrollY < 100) {
        throw new Error(
          `Scroll falhou em #${secao.id}: scrollY=${info.scrollY} (ainda no hero)`
        )
      }
      await espera(500)
      const { data } = await cdp('Page.captureScreenshot', {
        format: 'png',
        captureBeyondViewport: false
      })
      const dest = path.join(saida, secao.arquivo)
      fs.writeFileSync(dest, Buffer.from(data, 'base64'))
      console.log(
        `ok ${dest} scrollY=${info.scrollY} rectTop=${info.rectTop} «${info.heading}»`
      )
    }
    ws.close()
  } finally {
    await encerrar()
  }
}

main().catch((erro) => {
  console.error(erro.message)
  process.exitCode = 1
})
