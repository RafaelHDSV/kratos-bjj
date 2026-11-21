import { sentryVitePlugin } from '@sentry/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { defineConfig, loadEnv } from 'vite'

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

  if (!env.VITE_PUBLIC_URL) process.env.VITE_PUBLIC_URL = PUBLIC_URL_FALLBACK

  const release = env.VERCEL_GIT_COMMIT_SHA ?? ''
  const uploadSourceMaps = Boolean(
    env.SENTRY_AUTH_TOKEN && env.SENTRY_ORG && env.SENTRY_PROJECT
  )

  return {
    plugins: [
      react(),
      tailwindcss(),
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
