import { CalendarClock } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { SITE } from '@/content/site'
import type { ScheduleRow } from '@/lib/supabase/types'
import { WEEK_DAYS, todayLabel } from '@/lib/schedule/week'

const ROW_PX = 72

/** Cores de turma no escuro — contraste alto, sem copiar a paleta Renzo clara. */
function cohortTone(cohort: string): string {
  const c = cohort.toLowerCase()
  if (/infantil|kids|kid/.test(c)) {
    return 'bg-emerald-700 text-emerald-50'
  }
  if (/feminino|mulher/.test(c)) {
    return 'bg-fuchsia-800 text-fuchsia-50'
  }
  if (/nogi|no[\s-]?gi/.test(c)) {
    return 'bg-sky-700 text-sky-50'
  }
  if (/adulto/.test(c)) {
    return 'bg-primary text-primary-foreground'
  }
  return 'bg-secondary text-secondary-foreground ring-1 ring-border'
}

function parseMinutes(value: string): number {
  const [h, m] = value.slice(0, 5).split(':').map(Number)
  return h * 60 + (m || 0)
}

function hourLabel(hour: number) {
  return `${String(hour).padStart(2, '0')}:00`
}

function overlapsHour(row: ScheduleRow, hour: number) {
  const start = parseMinutes(row.starts_at)
  const end = parseMinutes(row.ends_at)
  const slotStart = hour * 60
  const slotEnd = (hour + 1) * 60
  return start < slotEnd && end > slotStart
}

/** Só horas que têm pelo menos um treino. */
function buildActiveHours(rows: ScheduleRow[]): number[] {
  const set = new Set<number>()
  for (const row of rows) {
    const start = parseMinutes(row.starts_at)
    const end = parseMinutes(row.ends_at)
    const first = Math.floor(start / 60)
    const last = Math.ceil(end / 60) - 1
    for (let h = first; h <= last; h += 1) set.add(h)
  }
  return [...set].sort((a, b) => a - b)
}

/**
 * Posição Y no eixo da grade (horas ativas empilhadas).
 * 20:30 numa linha 20:00 → metade da linha; duração em minutos → altura.
 */
function eventGeometry(
  row: ScheduleRow,
  hours: number[]
): { top: number; height: number } | null {
  const start = parseMinutes(row.starts_at)
  const end = parseMinutes(row.ends_at)
  if (end <= start) return null

  const startHour = Math.floor(start / 60)
  const startIdx = hours.indexOf(startHour)
  if (startIdx === -1) return null

  const offsetInHour = (start % 60) / 60
  const top = (startIdx + offsetInHour) * ROW_PX

  // Altura real pela duração; se houver buraco de horas omitidas no meio,
  // ainda usamos minutos de relógio (treinos não saltam horas vazias no meio).
  const height = Math.max(((end - start) / 60) * ROW_PX, ROW_PX * 0.35)

  return { top, height }
}

function useNow(tickMs = 30_000) {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), tickMs)
    return () => window.clearInterval(id)
  }, [tickMs])
  return now
}

type ScheduleGridProps = {
  schedules: ScheduleRow[]
  doubtsHref?: string
  doubtsLabel?: string
}

export function ScheduleGrid({
  schedules,
  doubtsHref,
  doubtsLabel = SITE.scheduleDoubtsLabel
}: ScheduleGridProps) {
  const today = todayLabel()
  const now = useNow()
  const hours = useMemo(() => buildActiveHours(schedules), [schedules])

  const byDay = useMemo(() => {
    const map = new Map<string, ScheduleRow[]>()
    for (const day of WEEK_DAYS) {
      map.set(
        day,
        schedules.filter((row) => row.day === day)
      )
    }
    return map
  }, [schedules])

  const nowTop = useMemo(() => {
    if (!today || !hours.length) return null
    const minutes = now.getHours() * 60 + now.getMinutes()
    const hour = now.getHours()
    const idx = hours.indexOf(hour)
    if (idx === -1) return null
    return (idx + (minutes % 60) / 60) * ROW_PX
  }, [today, hours, now])

  if (!schedules.length) {
    return (
      <p className="text-muted-foreground">{SITE.scheduleEmpty}</p>
    )
  }

  const bodyHeight = hours.length * ROW_PX
  const colTemplate = `4.5rem repeat(${WEEK_DAYS.length}, minmax(5.5rem, 1fr))`

  return (
    <div>
      <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="mb-4 inline-flex size-11 items-center justify-center rounded-md border border-gold/35 bg-gold/10 text-gold">
            <CalendarClock className="size-5" aria-hidden />
          </span>
          <p className="mb-3 flex items-center gap-3 text-sm font-semibold tracking-[0.3em] text-gold uppercase">
            <span
              aria-hidden
              className="inline-block h-px w-8 bg-gradient-to-r from-gold to-transparent"
            />
            ( 02 ) — Horários
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-4xl leading-none tracking-wide uppercase sm:text-5xl">
            <span className="block text-foreground">Grade de</span>
            <span className="block text-muted-foreground">Horários</span>
          </h2>
        </div>
        {doubtsHref ? (
          <a
            href={doubtsHref}
            target={doubtsHref.startsWith('http') ? '_blank' : undefined}
            rel={doubtsHref.startsWith('http') ? 'noreferrer' : undefined}
            className="inline-flex min-h-11 items-center text-sm font-semibold tracking-[0.2em] text-muted-foreground uppercase hover:text-gold"
          >
            {doubtsLabel} —
          </a>
        ) : null}
      </div>

      <div className="-mx-6 overflow-x-auto px-6 md:mx-0 md:px-0">
        <div
          className="min-w-[56rem] border-y border-border"
          role="table"
          aria-label="Grade de horários semanal"
        >
          <div
            className="grid border-b border-border"
            style={{ gridTemplateColumns: colTemplate }}
            role="row"
          >
            <div
              className="px-2 py-4 text-xs font-semibold tracking-[0.22em] text-muted-foreground uppercase"
              role="columnheader"
            >
              Horário
            </div>
            {WEEK_DAYS.map((day) => {
              const isToday = day === today
              return (
                <div
                  key={day}
                  className={`px-2 py-4 text-xs font-semibold tracking-[0.14em] uppercase ${
                    isToday
                      ? 'bg-gold/5 text-foreground'
                      : 'text-muted-foreground'
                  }`}
                  role="columnheader"
                >
                  {day}
                  {isToday ? (
                    <span className="text-gold"> · Hoje</span>
                  ) : null}
                </div>
              )
            })}
          </div>

          <div
            className="grid"
            style={{ gridTemplateColumns: colTemplate }}
          >
            <div
              className="relative border-r border-border"
              style={{ height: bodyHeight }}
              aria-hidden
            >
              {hours.map((hour, index) => (
                <div
                  key={hour}
                  className="absolute right-0 left-0 border-b border-border px-2 pt-1.5 text-sm tabular-nums text-muted-foreground last:border-b-0"
                  style={{ top: index * ROW_PX, height: ROW_PX }}
                >
                  {hourLabel(hour)}
                </div>
              ))}
            </div>

            {WEEK_DAYS.map((day) => {
              const isToday = day === today
              const rows = byDay.get(day) ?? []
              return (
                <div
                  key={day}
                  className={`relative border-r border-border last:border-r-0 ${
                    isToday ? 'bg-gold/5' : ''
                  }`}
                  style={{ height: bodyHeight }}
                  role="cell"
                >
                  {rows.map((row) => {
                    if (!hours.some((h) => overlapsHour(row, h))) return null
                    const geo = eventGeometry(row, hours)
                    if (!geo) return null
                    const startLabel = row.starts_at.slice(0, 5)
                    const endLabel = row.ends_at.slice(0, 5)
                    const rangeLabel = `${startLabel} – ${endLabel}`
                    return (
                      <div
                        key={row.id}
                        className={`absolute right-1 left-1 z-[1] flex flex-col justify-center overflow-hidden rounded-md px-2 py-1 text-xs leading-snug font-medium shadow-sm sm:text-sm ${cohortTone(row.cohort)}`}
                        style={{
                          top: geo.top,
                          height: geo.height
                        }}
                        title={`${row.cohort} · ${rangeLabel}`}
                      >
                        <span className="line-clamp-2 font-semibold">
                          {row.cohort}
                        </span>
                        <span className="mt-0.5 text-[0.65rem] tabular-nums opacity-90 sm:text-xs">
                          {rangeLabel}
                        </span>
                      </div>
                    )
                  })}

                  {/* Linhas de hora por cima dos cards (ex.: fim das 20h). */}
                  {hours.map((hour, index) => (
                    <div
                      key={`${day}-line-${hour}`}
                      className="pointer-events-none absolute right-0 left-0 z-[3] border-b border-border"
                      style={{ top: index * ROW_PX, height: ROW_PX }}
                    />
                  ))}

                  {isToday && nowTop !== null ? (
                    <div
                      className="pointer-events-none absolute right-0 left-0 z-[4] flex items-center"
                      style={{ top: nowTop }}
                      aria-hidden
                    >
                      <span className="size-2 shrink-0 -translate-x-1/2 rounded-full bg-gold shadow-[0_0_8px_rgba(201,162,39,0.55)]" />
                      <span className="h-0.5 flex-1 bg-gold shadow-[0_0_8px_rgba(201,162,39,0.45)]" />
                    </div>
                  ) : null}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
