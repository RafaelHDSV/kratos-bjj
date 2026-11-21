import { useEffect, useState, type FormEvent } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { FALLBACK_COPY } from '@/lib/cms/fallback'
import { supabase } from '@/lib/supabase/client'
import type { ScheduleRow } from '@/lib/supabase/types'
import { useAdminSession } from '@/pages/admin/useAdminSession'

const COPY_KEYS = Object.keys(FALLBACK_COPY)
const LINK_KEYS = ['whatsapp_url', 'instagram_url', 'maps_url'] as const

export function AdminDashboardPage() {
  const { session, loading } = useAdminSession()
  const [copy, setCopy] = useState<Record<string, string>>({ ...FALLBACK_COPY })
  const [links, setLinks] = useState<Record<string, string>>({
    whatsapp_url: '',
    instagram_url: '',
    maps_url: ''
  })
  const [schedules, setSchedules] = useState<ScheduleRow[]>([])
  const [status, setStatus] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (!session) return
    void (async () => {
      const [copyRes, linkRes, scheduleRes] = await Promise.all([
        supabase.from('kratos_site_copy').select('key, value'),
        supabase.from('kratos_links').select('key, url'),
        supabase.from('kratos_schedules').select('*').order('sort')
      ])
      if (copyRes.data) {
        const next = { ...FALLBACK_COPY }
        for (const row of copyRes.data) next[row.key] = row.value
        setCopy(next)
      }
      if (linkRes.data) {
        setLinks((prev) => ({
          ...prev,
          ...Object.fromEntries(linkRes.data.map((r) => [r.key, r.url]))
        }))
      }
      if (scheduleRes.data) setSchedules(scheduleRes.data as ScheduleRow[])
    })()
  }, [session])

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background text-muted-foreground">
        Carregando…
      </div>
    )
  }

  if (!session) {
    return <Navigate to="/admin/login" replace />
  }

  async function saveCopy(event: FormEvent) {
    event.preventDefault()
    setBusy(true)
    setStatus(null)
    const rows = COPY_KEYS.map((key) => ({
      key,
      value: copy[key] ?? '',
      updated_at: new Date().toISOString()
    }))
    const { error } = await supabase.from('kratos_site_copy').upsert(rows)
    setBusy(false)
    setStatus(error ? error.message : 'Textos salvos.')
  }

  async function saveLinks(event: FormEvent) {
    event.preventDefault()
    setBusy(true)
    setStatus(null)
    const rows = LINK_KEYS.map((key) => ({ key, url: links[key] ?? '' }))
    const { error } = await supabase.from('kratos_links').upsert(rows)
    setBusy(false)
    setStatus(error ? error.message : 'Links salvos.')
  }

  async function saveSchedule(row: ScheduleRow) {
    setBusy(true)
    setStatus(null)
    const { error } = await supabase
      .from('kratos_schedules')
      .update({
        day: row.day,
        cohort: row.cohort,
        starts_at: row.starts_at,
        ends_at: row.ends_at,
        notes: row.notes,
        sort: row.sort
      })
      .eq('id', row.id)
    setBusy(false)
    setStatus(error ? error.message : 'Horário atualizado.')
  }

  async function addSchedule() {
    setBusy(true)
    setStatus(null)
    const nextSort = (schedules.at(-1)?.sort ?? 0) + 10
    const { data, error } = await supabase
      .from('kratos_schedules')
      .insert({
        day: 'Nova',
        cohort: 'Turma',
        starts_at: '19:00',
        ends_at: '20:00',
        notes: '',
        sort: nextSort
      })
      .select('*')
      .single()
    setBusy(false)
    if (error) {
      setStatus(error.message)
      return
    }
    setSchedules((prev) => [...prev, data as ScheduleRow])
    setStatus('Horário adicionado.')
  }

  async function removeSchedule(id: string) {
    setBusy(true)
    setStatus(null)
    const { error } = await supabase.from('kratos_schedules').delete().eq('id', id)
    setBusy(false)
    if (error) {
      setStatus(error.message)
      return
    }
    setSchedules((prev) => prev.filter((s) => s.id !== id))
    setStatus('Horário removido.')
  }

  async function signOut() {
    await supabase.auth.signOut()
  }

  return (
    <div className="min-h-screen bg-background px-6 py-10 text-foreground">
      <div className="mx-auto flex max-w-3xl flex-col gap-10">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-gold">CMS</p>
            <h1 className="text-2xl font-semibold">Kratos BJJ</h1>
          </div>
          <div className="flex gap-2">
            <Button asChild variant="outline" size="sm">
              <Link to="/">Ver site</Link>
            </Button>
            <Button variant="secondary" size="sm" onClick={() => void signOut()}>
              Sair
            </Button>
          </div>
        </header>

        {status ? (
          <p className="rounded-md border border-border bg-card px-4 py-3 text-sm">
            {status}
          </p>
        ) : null}

        <form onSubmit={saveCopy} className="space-y-4 rounded-lg border border-border bg-card p-6">
          <h2 className="text-lg font-medium text-gold">Textos da LP</h2>
          {COPY_KEYS.map((key) => (
            <div key={key} className="space-y-2">
              <Label htmlFor={key}>{key}</Label>
              <Textarea
                id={key}
                value={copy[key] ?? ''}
                onChange={(e) =>
                  setCopy((prev) => ({ ...prev, [key]: e.target.value }))
                }
              />
            </div>
          ))}
          <Button type="submit" disabled={busy}>
            Salvar textos
          </Button>
        </form>

        <form onSubmit={saveLinks} className="space-y-4 rounded-lg border border-border bg-card p-6">
          <h2 className="text-lg font-medium text-gold">Links</h2>
          {LINK_KEYS.map((key) => (
            <div key={key} className="space-y-2">
              <Label htmlFor={key}>{key}</Label>
              <Input
                id={key}
                value={links[key] ?? ''}
                onChange={(e) =>
                  setLinks((prev) => ({ ...prev, [key]: e.target.value }))
                }
              />
            </div>
          ))}
          <Button type="submit" disabled={busy}>
            Salvar links
          </Button>
        </form>

        <section className="space-y-4 rounded-lg border border-border bg-card p-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-medium text-gold">Horários</h2>
            <Button type="button" size="sm" disabled={busy} onClick={() => void addSchedule()}>
              Adicionar
            </Button>
          </div>
          {schedules.map((row) => (
            <div
              key={row.id}
              className="grid gap-3 rounded-md border border-border p-4 sm:grid-cols-2"
            >
              <Input
                value={row.day}
                onChange={(e) =>
                  setSchedules((prev) =>
                    prev.map((s) =>
                      s.id === row.id ? { ...s, day: e.target.value } : s
                    )
                  )
                }
                placeholder="Dia"
              />
              <Input
                value={row.cohort}
                onChange={(e) =>
                  setSchedules((prev) =>
                    prev.map((s) =>
                      s.id === row.id ? { ...s, cohort: e.target.value } : s
                    )
                  )
                }
                placeholder="Turma"
              />
              <Input
                value={row.starts_at.slice(0, 5)}
                onChange={(e) =>
                  setSchedules((prev) =>
                    prev.map((s) =>
                      s.id === row.id ? { ...s, starts_at: e.target.value } : s
                    )
                  )
                }
                placeholder="Início"
              />
              <Input
                value={row.ends_at.slice(0, 5)}
                onChange={(e) =>
                  setSchedules((prev) =>
                    prev.map((s) =>
                      s.id === row.id ? { ...s, ends_at: e.target.value } : s
                    )
                  )
                }
                placeholder="Fim"
              />
              <Input
                className="sm:col-span-2"
                value={row.notes}
                onChange={(e) =>
                  setSchedules((prev) =>
                    prev.map((s) =>
                      s.id === row.id ? { ...s, notes: e.target.value } : s
                    )
                  )
                }
                placeholder="Observações"
              />
              <div className="flex gap-2 sm:col-span-2">
                <Button
                  type="button"
                  size="sm"
                  disabled={busy}
                  onClick={() => void saveSchedule(row)}
                >
                  Salvar
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  disabled={busy}
                  onClick={() => void removeSchedule(row.id)}
                >
                  Remover
                </Button>
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  )
}
