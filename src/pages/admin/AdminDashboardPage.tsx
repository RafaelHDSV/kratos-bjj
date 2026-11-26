import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { supabase } from '@/lib/supabase/client'
import type { GalleryRow, ScheduleRow } from '@/lib/supabase/types'
import { COHORT_PRESETS, WEEK_DAYS, dayRank } from '@/lib/schedule/week'
import { useAdminSession } from '@/pages/admin/useAdminSession'

const LINK_FIELDS = [
  {
    key: 'whatsapp_url',
    label: 'WhatsApp',
    hint: 'Link do grupo ou da conversa usada nos botões do site'
  },
  {
    key: 'instagram_url',
    label: 'Instagram',
    hint: 'Perfil @kratosbjjvotorantim (ou o oficial atual)'
  },
  {
    key: 'maps_url',
    label: 'Google Maps',
    hint: 'Link direto do ponto no mapa'
  }
] as const

type LinkKey = (typeof LINK_FIELDS)[number]['key']

const selectClassName =
  'border-input bg-background h-9 w-full rounded-md border px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]'

function timeValue(value: string) {
  return value.slice(0, 5)
}

export function AdminDashboardPage() {
  const { session, loading } = useAdminSession()
  const [links, setLinks] = useState<Record<LinkKey, string>>({
    whatsapp_url: '',
    instagram_url: '',
    maps_url: ''
  })
  const [schedules, setSchedules] = useState<ScheduleRow[]>([])
  const [professor, setProfessor] = useState<GalleryRow | null>(null)
  const [status, setStatus] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (!session) return
    void (async () => {
      const [linkRes, scheduleRes, galleryRes] = await Promise.all([
        supabase.from('kratos_links').select('key, url'),
        supabase.from('kratos_schedules').select('*').order('sort'),
        supabase.from('kratos_gallery').select('*').order('sort').limit(1)
      ])
      if (linkRes.data) {
        setLinks((prev) => ({
          ...prev,
          ...Object.fromEntries(
            linkRes.data
              .filter((r) =>
                LINK_FIELDS.some((f) => f.key === r.key)
              )
              .map((r) => [r.key, r.url])
          )
        }))
      }
      if (scheduleRes.data) setSchedules(scheduleRes.data as ScheduleRow[])
      if (galleryRes.data?.[0]) {
        setProfessor(galleryRes.data[0] as GalleryRow)
      }
    })()
  }, [session])

  const schedulesSorted = useMemo(
    () =>
      [...schedules].sort((a, b) => {
        const byDay = dayRank(a.day) - dayRank(b.day)
        if (byDay !== 0) return byDay
        return timeValue(a.starts_at).localeCompare(timeValue(b.starts_at))
      }),
    [schedules]
  )

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background text-muted-foreground">
        Carregando…
      </div>
    )
  }

  if (!session) {
    return <Navigate to="/login" replace />
  }

  function patchSchedule(id: string, patch: Partial<ScheduleRow>) {
    setSchedules((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...patch } : s))
    )
  }

  async function saveLinks(event: FormEvent) {
    event.preventDefault()
    setBusy(true)
    setStatus(null)
    const rows = LINK_FIELDS.map(({ key }) => ({
      key,
      url: links[key] ?? ''
    }))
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
        starts_at: timeValue(row.starts_at),
        ends_at: timeValue(row.ends_at),
        notes: '',
        sort: row.sort
      })
      .eq('id', row.id)
    setBusy(false)
    setStatus(error ? error.message : 'Horário atualizado.')
  }

  async function addSchedule(day: (typeof WEEK_DAYS)[number] = 'Segunda') {
    setBusy(true)
    setStatus(null)
    const nextSort = (schedules.at(-1)?.sort ?? 0) + 10
    const { data, error } = await supabase
      .from('kratos_schedules')
      .insert({
        day,
        cohort: 'Adulto',
        starts_at: '19:30',
        ends_at: '21:00',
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

  async function saveProfessor(event: FormEvent) {
    event.preventDefault()
    if (!professor) return
    setBusy(true)
    setStatus(null)
    const { error } = await supabase
      .from('kratos_gallery')
      .update({
        url: professor.url,
        alt: professor.alt || 'Professor Rodrigo — Kratos BJJ',
        sort: professor.sort
      })
      .eq('id', professor.id)
    setBusy(false)
    setStatus(error ? error.message : 'Foto do professor salva.')
  }

  async function ensureProfessor() {
    setBusy(true)
    setStatus(null)
    const { data, error } = await supabase
      .from('kratos_gallery')
      .insert({
        url: '/gallery/professor-rodrigo.jpg',
        alt: 'Professor Rodrigo — Kratos BJJ',
        sort: 10
      })
      .select('*')
      .single()
    setBusy(false)
    if (error) {
      setStatus(error.message)
      return
    }
    setProfessor(data as GalleryRow)
    setStatus('Foto do professor criada — ajuste se precisar.')
  }

  async function signOut() {
    await supabase.auth.signOut()
  }

  let lastDay: string | null = null

  return (
    <div className="min-h-screen bg-background px-6 py-10 text-foreground">
      <div className="mx-auto flex max-w-3xl flex-col gap-10">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img
              src="/brand/logo.jpg"
              alt=""
              className="size-12 rounded-full object-cover ring-1 ring-gold/50"
            />
            <div>
              <p className="text-sm tracking-[0.3em] text-gold uppercase">CMS</p>
              <h1 className="text-2xl font-semibold">Painel Kratos</h1>
            </div>
          </div>
          <div className="flex gap-2">
            <Button asChild variant="outline">
              <Link to="/">Ver site</Link>
            </Button>
            <Button variant="secondary" onClick={() => void signOut()}>
              Sair
            </Button>
          </div>
        </header>

        {status ? (
          <p
            className="rounded-md border border-border bg-card px-4 py-3 text-sm"
            role="status"
          >
            {status}
          </p>
        ) : null}

        <form
          onSubmit={saveLinks}
          className="space-y-5 rounded-lg border border-border bg-card p-6"
        >
          <div>
            <h2 className="text-lg font-medium text-gold">Links</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              CTAs do site: WhatsApp, Instagram e mapa.
            </p>
          </div>
          {LINK_FIELDS.map(({ key, label, hint }) => (
            <div key={key} className="space-y-2">
              <Label htmlFor={key}>{label}</Label>
              <Input
                id={key}
                type="url"
                inputMode="url"
                autoComplete="url"
                placeholder="https://"
                value={links[key] ?? ''}
                onChange={(e) =>
                  setLinks((prev) => ({ ...prev, [key]: e.target.value }))
                }
              />
              <p className="text-xs text-muted-foreground">{hint}</p>
            </div>
          ))}
          <Button type="submit" disabled={busy}>
            Salvar links
          </Button>
        </form>

        <section className="space-y-5 rounded-lg border border-border bg-card p-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-lg font-medium text-gold">Horários</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Alimentam a grade semanal do site. Turmas: Nogi, Adulto, Infantil,
                Feminino.
              </p>
            </div>
            <Button
              type="button"
              disabled={busy}
              onClick={() => void addSchedule()}
            >
              Nova aula
            </Button>
          </div>

          {schedulesSorted.length === 0 ? (
            <p className="rounded-md border border-dashed border-border px-4 py-8 text-center text-sm text-muted-foreground">
              Nenhuma aula ainda. Use “Nova aula” para montar a grade.
            </p>
          ) : null}

          <div className="space-y-3">
            {schedulesSorted.map((row) => {
              const showDayHeader = row.day !== lastDay
              lastDay = row.day
              const dayInList = WEEK_DAYS.includes(
                row.day as (typeof WEEK_DAYS)[number]
              )

              return (
                <div key={row.id} className="space-y-2">
                  {showDayHeader ? (
                    <p className="pt-2 text-xs font-medium tracking-[0.2em] text-gold uppercase">
                      {row.day || 'Sem dia'}
                    </p>
                  ) : null}
                  <article className="rounded-lg border border-border bg-background/60 p-4">
                    <div className="grid gap-3 sm:grid-cols-[minmax(0,7.5rem)_minmax(0,1fr)_auto_auto]">
                      <div className="space-y-1.5">
                        <Label htmlFor={`day-${row.id}`}>Dia</Label>
                        <select
                          id={`day-${row.id}`}
                          className={selectClassName}
                          value={dayInList ? row.day : ''}
                          onChange={(e) =>
                            patchSchedule(row.id, { day: e.target.value })
                          }
                        >
                          {!dayInList ? (
                            <option value="">Escolher…</option>
                          ) : null}
                          {WEEK_DAYS.map((d) => (
                            <option key={d} value={d}>
                              {d}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <Label htmlFor={`cohort-${row.id}`}>Turma</Label>
                        <Input
                          id={`cohort-${row.id}`}
                          list={`cohort-presets-${row.id}`}
                          value={row.cohort}
                          onChange={(e) =>
                            patchSchedule(row.id, { cohort: e.target.value })
                          }
                          placeholder="Ex.: Adulto"
                        />
                        <datalist id={`cohort-presets-${row.id}`}>
                          {COHORT_PRESETS.map((c) => (
                            <option key={c} value={c} />
                          ))}
                        </datalist>
                      </div>

                      <div className="space-y-1.5">
                        <Label htmlFor={`start-${row.id}`}>Início</Label>
                        <Input
                          id={`start-${row.id}`}
                          type="time"
                          value={timeValue(row.starts_at)}
                          onChange={(e) =>
                            patchSchedule(row.id, {
                              starts_at: e.target.value
                            })
                          }
                        />
                      </div>

                      <div className="space-y-1.5">
                        <Label htmlFor={`end-${row.id}`}>Fim</Label>
                        <Input
                          id={`end-${row.id}`}
                          type="time"
                          value={timeValue(row.ends_at)}
                          onChange={(e) =>
                            patchSchedule(row.id, { ends_at: e.target.value })
                          }
                        />
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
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
                  </article>
                </div>
              )
            })}
          </div>
        </section>

        <section className="space-y-5 rounded-lg border border-border bg-card p-6">
          <div>
            <h2 className="text-lg font-medium text-gold">Foto do professor</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Uma imagem só — aparece na seção do Professor Rodrigo.
            </p>
          </div>

          {!professor ? (
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">
                Nenhuma foto no CMS. Pode começar pela imagem padrão do site.
              </p>
              <Button
                type="button"
                disabled={busy}
                onClick={() => void ensureProfessor()}
              >
                Usar foto padrão
              </Button>
            </div>
          ) : (
            <form
              onSubmit={saveProfessor}
              className="grid gap-4 sm:grid-cols-[8rem_1fr]"
            >
              <img
                src={professor.url}
                alt={professor.alt || 'Professor'}
                className="aspect-[4/5] w-32 rounded-lg object-cover ring-1 ring-gold/30"
              />
              <div className="space-y-3">
                <div className="space-y-2">
                  <Label htmlFor="professor-url">Endereço da imagem</Label>
                  <Input
                    id="professor-url"
                    value={professor.url}
                    onChange={(e) =>
                      setProfessor((prev) =>
                        prev ? { ...prev, url: e.target.value } : prev
                      )
                    }
                    placeholder="/gallery/professor-rodrigo.jpg"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="professor-alt">Legenda</Label>
                  <Input
                    id="professor-alt"
                    value={professor.alt}
                    onChange={(e) =>
                      setProfessor((prev) =>
                        prev ? { ...prev, alt: e.target.value } : prev
                      )
                    }
                    placeholder="Professor Rodrigo — Kratos BJJ"
                  />
                </div>
                <Button type="submit" disabled={busy}>
                  Salvar foto
                </Button>
              </div>
            </form>
          )}
        </section>
      </div>
    </div>
  )
}
