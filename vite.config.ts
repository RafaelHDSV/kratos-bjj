import { sentryVitePlugin } from '@sentry/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { spawnSync } from 'node:child_process'
import path from 'path'
import { defineConfig, loadEnv, type Plugin } from 'vite'

function seoFilesPlugin(publicUrl: string): Plugin {
  return {
    name: 'kratos-seo-files',
    closeBundle() {
      const r = spawnSync(
        process.execPath,
        [
          path.resolve(__dirname, 'scripts/write-seo-files.mjs'),
          publicUrl,
          path.resolve(__dirname, 'dist')
        ],
        { stdio: 'inherit' }
      )
      if (r.status !== 0) {
        throw new Error('kratos-seo-files: write-seo-files.mjs falhou')
      }
    }
  }
}

const PUBLIC_URL_FALLBACK = 'https://kratos-bjj.vercel.app'

function assertProductionSupabaseEnv(mode: string, env: Record<string, string>) {
  if (mode !== 'production') return

  const missing = (['VITE_SUPABASE_URL', 'VITE_SUPABASE_ANON_KEY'] as const).filter(
    (key) => !env[key]?.trim()
  )

  if (missing.length > 0) {
    throw new Error(
      `[vite] Production build requires ${missing.join(' and ')}. ` +
        'Configure them in Vercel / CI or .env before yarn build.'
    )
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  assertProductionSupabaseEnv(mode, env)

  const publicUrl = (env.VITE_PUBLIC_URL || PUBLIC_URL_FALLBACK).replace(
    /\/+$/,
    ''
  )
  if (!env.VITE_PUBLIC_URL) process.env.VITE_PUBLIC_URL = publicUrl

  const release = env.VERCEL_GIT_COMMIT_SHA ?? ''
  const uploadSourceMaps = Boolean(
    env.SENTRY_AUTH_TOKEN && env.SENTRY_ORG && env.SENTRY_PROJECT
  )

  return {
    plugins: [
      react(),
      tailwindcss(),
      seoFilesPlugin(publicUrl),
      uploadSourceMaps &&
        sentryVitePlugin({
          authToken: env.SENTRY_AUTH_TOKEN,
          org: env.SENTRY_ORG,
          project: env.SENTRY_PROJECT,
          release: release ? { name: release } : undefined,
          sourcemaps: { filesToDeleteAfterUpload: ['./dist/**/*.map'] },
          telemetry: false
        })
    ],
    define: {
      'import.meta.env.VITE_SENTRY_RELEASE': JSON.stringify(release)
    },
    build: {
      sourcemap: uploadSourceMaps ? 'hidden' : false
    },
    server: {
      port: 3333
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, 'src')
      }
    },
    optimizeDeps: {
      exclude: ['@vieira/institucional', '@vieira/analytics']
    }
  }
})
