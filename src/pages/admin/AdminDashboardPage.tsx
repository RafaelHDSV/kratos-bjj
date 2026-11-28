import { Plus, Trash2 } from 'lucide-react'
import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  DEFAULT_PROFESSOR_ALT,
  DEFAULT_PROFESSOR_URL,
  resolveProfessorAlt,
  resolveProfessorUrl
} from '@/lib/cms/professor'
import {
  DEFAULT_PRICES,
  PRICE_FIELDS,
  type PriceKey
} from '@/lib/cms/pricing'
import { cohortBar, cohortTone } from '@/lib/schedule/cohort'
import { COHORT_PRESETS, WEEK_DAYS, dayRank } from '@/lib/schedule/week'
import { supabase } from '@/lib/supabase/client'
import type { GalleryRow, ScheduleRow } from '@/lib/supabase/types'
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

const timeInputClassName =
  'border-input bg-background h-9 w-full min-w-0 rounded-md border px-2 text-sm tabular-nums shadow-xs outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]'

function timeValue(value: string) {
  return value.slice(0, 5)
}

function CohortPicker({
  value,
  onChange
}: {
  value: string
  onChange: (cohort: string) => void
}) {
  const known = COHORT_PRESETS.includes(
    value as (typeof COHORT_PRESETS)[number]
  )
  return (
    <div className="flex flex-wrap gap-1" role="group" aria-label="Turma">
      {!known ? (
        <button
          type="button"
          className={`rounded px-2 py-1 text-[0.65rem] font-semibold ring-1 ring-border ${cohortTone(value)}`}
          aria-pressed
        >
          {value}
        </button>
      ) : null}
      {COHORT_PRESETS.map((cohort) => {
        const active = value === cohort
        return (
          <button
            key={cohort}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(cohort)}
            className={`rounded px-2 py-1 text-[0.65rem] font-semibold transition-opacity ${
              active
                ? cohortTone(cohort)
                : 'bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground'
            }`}
          >
            {cohort}
          </button>
        )
      })}
    </div>
  )
}

export function AdminDashboardPage() {
  const { session, loading, isAdmin } = useAdminSession()
  const [links, setLinks] = useState<Record<LinkKey, string>>({
    whatsapp_url: '',
    instagram_url: '',
    maps_url: ''
  })
  const [prices, setPrices] = useState<Record<PriceKey, string>>({
    ...DEFAULT_PRICES
  })
  const [schedules, setSchedules] = useState<ScheduleRow[]>([])
  const [professor, setProfessor] = useState<GalleryRow | null>(null)
  const [professorUrlDraft, setProfessorUrlDraft] = useState('')
  const [professorAltDraft, setProfessorAltDraft] = useState('')
  const [status, setStatus] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (!session || !isAdmin) return
    void (async () => {
      const [linkRes, scheduleRes, galleryRes, copyRes] = await Promise.all([
        supabase.from('kratos_links').select('key, url'),
        supabase.from('kratos_schedules').select('*').order('sort'),
        supabase.from('kratos_gallery').select('*').order('sort').limit(1),
        supabase.from('kratos_site_copy').select('key, value')
      ])
      if (linkRes.data) {
        setLinks((prev) => ({
          ...prev,
          ...Object.fromEntries(
            linkRes.data
              .filter((r) => LINK_FIELDS.some((f) => f.key === r.key))
              .map((r) => [r.key, r.url])
          )
        }))
      }
      if (copyRes.data) {
        setPrices((prev) => {
          const next = { ...prev }
          for (const row of copyRes.data) {
            if (PRICE_FIELDS.some((f) => f.key === row.key)) {
              next[row.key as PriceKey] = row.value
            }
          }
          return next
        })
      }
      if (scheduleRes.data) setSchedules(scheduleRes.data as ScheduleRow[])
      const row = galleryRes.data?.[0] as GalleryRow | undefined
      if (row) {
        setProfessor(row)
        const isDefault =
          !row.url.trim() || row.url.trim() === DEFAULT_PROFESSOR_URL
        setProfessorUrlDraft(isDefault ? '' : row.url)
        setProfessorAltDraft(
          row.alt.trim() === DEFAULT_PROFESSOR_ALT ? '' : row.alt
        )
      } else {
        setProfessor(null)
        setProfessorUrlDraft('')
        setProfessorAltDraft('')
      }
    })()
  }, [session, isAdmin])

  const byDay = useMemo(() => {
    const map = new Map<string, ScheduleRow[]>()
    for (const day of WEEK_DAYS) map.set(day, [])
    const sorted = [...schedules].sort((a, b) => {
      const byD = dayRank(a.day) - dayRank(b.day)
      if (byD !== 0) return byD
      return timeValue(a.starts_at).localeCompare(timeValue(b.starts_at))
    })
    for (const row of sorted) {
      const list = map.get(row.day) ?? map.get('Segunda')!
      list.push(row)
      map.set(row.day, list)
    }
    return map
  }, [schedules])

  const previewUrl = resolveProfessorUrl(professorUrlDraft)
  const previewAlt = resolveProfessorAlt(professorAltDraft)
  const usingDefaultPhoto = !professorUrlDraft.trim()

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

  if (!isAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-6 text-foreground">
        <div className="w-full max-w-md space-y-5 rounded-lg border border-border bg-card p-8 text-center">
          <h1 className="text-xl font-semibold">Sem acesso ao painel</h1>
          <p className="text-sm text-muted-foreground">
            Esta conta não tem permissão para editar o site da Kratos BJJ.
          </p>
          <div className="flex justify-center gap-2">
            <Button asChild variant="outline">
              <Link to="/">Ver site</Link>
            </Button>
            <Button variant="secondary" onClick={() => void signOut()}>
              Sair
            </Button>
          </div>
        </div>
      </div>
    )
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

  async function savePrices(event: FormEvent) {
    event.preventDefault()
    setBusy(true)
    setStatus(null)
    const rows = PRICE_FIELDS.map(({ key }) => ({
      key,
      value: (prices[key] ?? '').replace(/[^\d]/g, '') || DEFAULT_PRICES[key]
    }))
    const { error } = await supabase.from('kratos_site_copy').upsert(rows)
    setBusy(false)
    if (!error) {
      setPrices((prev) => {
        const next = { ...prev }
        for (const row of rows) next[row.key as PriceKey] = row.value
        return next
      })
    }
    setStatus(error ? error.message : 'Preços salvos.')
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

  async function addSchedule(day: (typeof WEEK_DAYS)[number]) {
    setBusy(true)
    setStatus(null)
    const nextSort = (schedules.at(-1)?.sort ?? 0) + 10
    const { data, error } = await supabase
      .from('kratos_schedules')
      .insert({
        day,
        cohort: 'Adulto',
        starts_at: '20:30',
        ends_at: '21:30',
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
    setStatus(`Aula adicionada em ${day}.`)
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
    setBusy(true)
    setStatus(null)

    const url = professorUrlDraft.trim()
    const alt = professorAltDraft.trim() || DEFAULT_PROFESSOR_ALT
    const payload = { url, alt, sort: professor?.sort ?? 10 }

    if (professor) {
      const { error } = await supabase
        .from('kratos_gallery')
        .update(payload)
        .eq('id', professor.id)
      setBusy(false)
      if (error) {
        setStatus(error.message)
        return
      }
      setProfessor({ ...professor, ...payload })
      setStatus(
        url
          ? 'Foto do professor salva (URL personalizada).'
          : 'Foto do professor: padrão do site (URL vazia).'
      )
      return
    }

    const { data, error } = await supabase
      .from('kratos_gallery')
      .insert(payload)
      .select('*')
      .single()
    setBusy(false)
    if (error) {
      setStatus(error.message)
      return
    }
    setProfessor(data as GalleryRow)
    setStatus(
      url
        ? 'Foto do professor criada.'
        : 'Foto do professor: usando o padrão do site.'
    )
  }

  async function signOut() {
    await supabase.auth.signOut()
  }

  return (
    <div className="min-h-screen bg-background px-6 py-10 text-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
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
          className="mx-auto w-full max-w-3xl space-y-5 rounded-lg border border-border bg-card p-6"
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

        <form
          onSubmit={savePrices}
          className="mx-auto w-full max-w-3xl space-y-5 rounded-lg border border-border bg-card p-6"
        >
          <div>
            <h2 className="text-lg font-medium text-gold">Preços</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Valores em reais exibidos na LP, no bloco de fundador e na FAQ.
              Só números.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {PRICE_FIELDS.map(({ key, label, hint }) => (
              <div key={key} className="space-y-2">
                <Label htmlFor={key}>{label}</Label>
                <div className="relative">
                  <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm text-muted-foreground">
                    R$
                  </span>
                  <Input
                    id={key}
                    inputMode="numeric"
                    pattern="[0-9]*"
                    className="pl-10 tabular-nums"
                    value={prices[key] ?? ''}
                    onChange={(e) =>
                      setPrices((prev) => ({
                        ...prev,
                        [key]: e.target.value.replace(/[^\d]/g, '')
                      }))
                    }
                    placeholder={DEFAULT_PRICES[key]}
                  />
                </div>
                <p className="text-xs text-muted-foreground">{hint}</p>
              </div>
            ))}
          </div>
          <Button type="submit" disabled={busy}>
            Salvar preços
          </Button>
        </form>

        <section className="space-y-5 rounded-lg border border-border bg-card p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-lg tracking-wide text-gold">
                Horários
              </h2>
              <p className="mt-1 max-w-xl text-sm text-muted-foreground">
                Grade Dom–Sáb como no site. Escolha a turma pelas cores, ajuste
                o horário e salve o card.
              </p>
            </div>
            <ul className="flex flex-wrap gap-1.5" aria-label="Cores das turmas">
              {COHORT_PRESETS.map((cohort) => (
                <li
                  key={cohort}
                  className={`rounded px-2 py-0.5 text-[0.65rem] font-semibold ${cohortTone(cohort)}`}
                >
                  {cohort}
                </li>
              ))}
            </ul>
          </div>

          <div className="-mx-2 overflow-x-auto px-2 pb-1">
            <div
              className="min-w-[64rem] overflow-hidden rounded-lg border border-border bg-background/40"
              role="table"
              aria-label="Editor da grade semanal"
            >
              <div
                className="grid border-b border-border bg-card/80"
                style={{
                  gridTemplateColumns: `repeat(${WEEK_DAYS.length}, minmax(8.75rem, 1fr))`
                }}
              >
                {WEEK_DAYS.map((day) => (
                  <div
                    key={day}
                    className="flex items-center justify-between gap-2 border-r border-border px-2.5 py-3 last:border-r-0"
                  >
                    <span className="text-[0.7rem] font-semibold tracking-[0.16em] text-foreground uppercase">
                      {day.slice(0, 3)}
                    </span>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      className="h-7 gap-1 border-gold/30 px-2 text-[0.65rem] text-gold hover:bg-gold/10"
                      disabled={busy}
                      onClick={() => void addSchedule(day)}
                    >
                      <Plus className="size-3" aria-hidden />
                      Aula
                    </Button>
                  </div>
                ))}
              </div>

              <div
                className="grid items-start"
                style={{
                  gridTemplateColumns: `repeat(${WEEK_DAYS.length}, minmax(8.75rem, 1fr))`
                }}
              >
                {WEEK_DAYS.map((day) => {
                  const rows = byDay.get(day) ?? []
                  return (
                    <div
                      key={day}
                      className="min-h-[14rem] space-y-2.5 border-r border-border p-2.5 last:border-r-0"
                    >
                      {rows.length === 0 ? (
                        <div className="flex h-full min-h-[11rem] flex-col items-center justify-center rounded-md border border-dashed border-border/80 bg-muted/10 px-2 py-8 text-center">
                          <p className="text-[0.7rem] text-muted-foreground">
                            Sem aula
                          </p>
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => void addSchedule(day)}
                            className="mt-2 text-[0.65rem] font-medium text-gold underline-offset-2 hover:underline disabled:opacity-50"
                          >
                            Adicionar
                          </button>
                        </div>
                      ) : null}
                      {rows.map((row) => (
                        <article
                          key={row.id}
                          className="overflow-hidden rounded-lg border border-border bg-card shadow-[0_1px_0_rgba(201,162,39,0.08)]"
                        >
                          <div
                            className={`h-1.5 w-full ${cohortBar(row.cohort)}`}
                            aria-hidden
                          />
                          <div className="space-y-3 p-2.5">
                            <CohortPicker
                              value={row.cohort}
                              onChange={(cohort) =>
                                patchSchedule(row.id, { cohort })
                              }
                            />
                            <div className="grid grid-cols-2 gap-2">
                              <div className="space-y-1">
                                <Label
                                  htmlFor={`start-${row.id}`}
                                  className="text-[0.65rem] tracking-wide text-muted-foreground uppercase"
                                >
                                  Início
                                </Label>
                                <Input
                                  id={`start-${row.id}`}
                                  type="time"
                                  className={timeInputClassName}
                                  value={timeValue(row.starts_at)}
                                  onChange={(e) =>
                                    patchSchedule(row.id, {
                                      starts_at: e.target.value
                                    })
                                  }
                                />
                              </div>
                              <div className="space-y-1">
                                <Label
                                  htmlFor={`end-${row.id}`}
                                  className="text-[0.65rem] tracking-wide text-muted-foreground uppercase"
                                >
                                  Fim
                                </Label>
                                <Input
                                  id={`end-${row.id}`}
                                  type="time"
                                  className={timeInputClassName}
                                  value={timeValue(row.ends_at)}
                                  onChange={(e) =>
                                    patchSchedule(row.id, {
                                      ends_at: e.target.value
                                    })
                                  }
                                />
                              </div>
                            </div>
                            <div className="flex gap-1.5">
                              <Button
                                type="button"
                                size="sm"
                                className="h-8 flex-1 text-xs"
                                disabled={busy}
                                onClick={() => void saveSchedule(row)}
                              >
                                Salvar
                              </Button>
                              <Button
                                type="button"
                                size="sm"
                                variant="outline"
                                className="h-8 px-2.5 text-muted-foreground hover:border-destructive/40 hover:text-destructive"
                                disabled={busy}
                                aria-label={`Remover aula de ${day}`}
                                onClick={() => void removeSchedule(row.id)}
                              >
                                <Trash2 className="size-3.5" aria-hidden />
                              </Button>
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-3xl space-y-5 rounded-lg border border-border bg-card p-6">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-lg tracking-wide text-gold">
              Foto do professor
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              A prévia ao lado é o que o visitante vê no site.
            </p>
          </div>

          <div className="rounded-md border border-gold/25 bg-gold/5 px-4 py-3 text-sm text-muted-foreground">
            <p>
              <span className="font-medium text-foreground">Campo vazio</span>{' '}
              = usa a foto oficial do site (arquivo interno). Não apague a
              imagem: só deixe o endereço em branco.
            </p>
            <p className="mt-1.5">
              <span className="font-medium text-foreground">
                Com um link
              </span>{' '}
              (https://… ou caminho público) a prévia e o site passam a usar
              essa imagem no lugar da padrão.
            </p>
          </div>

          <form
            onSubmit={saveProfessor}
            className="grid gap-5 sm:grid-cols-[9rem_1fr]"
          >
            <div className="space-y-2">
              <div className="relative">
                <img
                  src={previewUrl}
                  alt={previewAlt}
                  className="aspect-[4/5] w-36 rounded-lg object-cover ring-1 ring-gold/30"
                />
                {usingDefaultPhoto ? (
                  <span className="absolute top-2 left-2 rounded bg-background/90 px-2 py-0.5 text-[0.65rem] font-semibold tracking-wide text-gold uppercase ring-1 ring-gold/40">
                    Padrão
                  </span>
                ) : (
                  <span className="absolute top-2 left-2 rounded bg-background/90 px-2 py-0.5 text-[0.65rem] font-semibold tracking-wide text-foreground uppercase ring-1 ring-border">
                    Personalizada
                  </span>
                )}
              </div>
              <p className="text-[0.7rem] leading-snug text-muted-foreground">
                {usingDefaultPhoto
                  ? 'Prévia da foto padrão do site.'
                  : 'Prévia da URL que você digitou.'}
              </p>
            </div>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="professor-url">Endereço da imagem</Label>
                <Input
                  id="professor-url"
                  value={professorUrlDraft}
                  onChange={(e) => setProfessorUrlDraft(e.target.value)}
                  placeholder="Deixe vazio para a foto padrão"
                />
                <p className="text-xs text-muted-foreground">
                  Arquivo padrão:{' '}
                  <code className="rounded bg-muted/40 px-1 py-0.5 text-[0.7rem] text-foreground/90">
                    {DEFAULT_PROFESSOR_URL}
                  </code>
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="professor-alt">Legenda (acessibilidade)</Label>
                <Input
                  id="professor-alt"
                  value={professorAltDraft}
                  onChange={(e) => setProfessorAltDraft(e.target.value)}
                  placeholder={DEFAULT_PROFESSOR_ALT}
                />
                <p className="text-xs text-muted-foreground">
                  Vazio usa a legenda padrão do professor.
                </p>
              </div>
              <Button type="submit" disabled={busy}>
                Salvar foto
              </Button>
            </div>
          </form>
        </section>
      </div>
    </div>
  )
}
