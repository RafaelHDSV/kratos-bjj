import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { supabase, supabaseConfigured } from '@/lib/supabase/client'
import { fetchIsAdmin, useAdminSession } from '@/pages/admin/useAdminSession'

function authErrorPt(message: string): string {
  const lower = message.toLowerCase()
  if (lower.includes('invalid login credentials')) {
    return 'E-mail ou senha incorretos.'
  }
  if (lower.includes('email not confirmed')) {
    return 'Confirme o e-mail antes de entrar.'
  }
  if (lower.includes('too many requests')) {
    return 'Muitas tentativas. Espere um momento e tente de novo.'
  }
  return message
}

export function AdminLoginPage() {
  const { session, loading, isAdmin } = useAdminSession()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  if (!loading && session && isAdmin) {
    return <Navigate to="/admin" replace />
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    setError(null)
    if (!supabaseConfigured) {
      setError('Configure VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY.')
      return
    }
    setSubmitting(true)
    const { error: signError } = await supabase.auth.signInWithPassword({
      email,
      password
    })
    if (signError) {
      setSubmitting(false)
      setError(authErrorPt(signError.message))
      return
    }
    // Auth compartilhado: login válido não basta, precisa estar na allowlist.
    if (!(await fetchIsAdmin())) {
      await supabase.auth.signOut()
      setSubmitting(false)
      setError('Esta conta não tem acesso ao painel.')
      return
    }
    setSubmitting(false)
    navigate('/admin', { replace: true })
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-md space-y-5 rounded-lg border border-border bg-card p-8"
      >
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-gold">Acesso</p>
          <h1 className="mt-2 text-2xl font-semibold">Painel Kratos BJJ</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Links, horários e foto do professor.
          </p>
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">E-mail</Label>
          <Input
            id="email"
            type="email"
            autoComplete="username"
            className="border-gold/30 bg-background focus-visible:border-gold/50"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Senha</Label>
          <Input
            id="password"
            type="password"
            autoComplete="current-password"
            className="border-gold/30 bg-background focus-visible:border-gold/50"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        {error ? <p className="text-sm text-destructive">{error}</p> : null}
        <Button type="submit" className="w-full" disabled={submitting}>
          {submitting ? 'Entrando…' : 'Entrar'}
        </Button>
        <p className="text-center text-sm text-muted-foreground">
          <Link
            to="/"
            className="inline-flex min-h-11 items-center underline-offset-4 hover:underline"
          >
            Voltar ao site
          </Link>
        </p>
      </form>
    </div>
  )
}
