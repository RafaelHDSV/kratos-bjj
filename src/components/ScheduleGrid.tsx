import { CalendarClock } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { SITE } from '@/content/site'
import type { ScheduleRow } from '@/lib/supabase/types'
import { WEEK_DAYS, todayLabel } from '@/lib/schedule/week'

const ROW_PX = 72
const GAP_PX = 48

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

/** Horas com treino + hora atual (linha vazia se não houver aula nela). */
function buildAxisHours(rows: ScheduleRow[], nowHour: number): number[] {
  const set = new Set<number>()
  for (const row of rows) {
    const start = parseMinutes(row.starts_at)
    const end = parseMinutes(row.ends_at)
    const first = Math.floor(start / 60)
    const last = Math.ceil(end / 60) - 1
    for (let h = first; h <= last; h += 1) set.add(h)
  }
  if (nowHour >= 0 && nowHour <= 23) set.add(nowHour)
  return [...set].sort((a, b) => a - b)
}

type HourSlot = { kind: 'hour'; hour: number }
type GapSlot = { kind: 'gap' }
type GridSlot = HourSlot | GapSlot

/** Insere faixa vazia entre manhã e noite (buraco > 1h no eixo). */
function buildSlots(hours: number[]): GridSlot[] {
  const slots: GridSlot[] = []
  for (let i = 0; i < hours.length; i += 1) {
    const hour = hours[i]!
    if (i > 0 && hour - hours[i - 1]! > 1) {
      slots.push({ kind: 'gap' })
    }
    slots.push({ kind: 'hour', hour })
  }
  return slots
}

function slotOffset(slots: GridSlot[], index: number): number {
  let y = 0
  for (let i = 0; i < index; i += 1) {
    y += slots[i]!.kind === 'gap' ? GAP_PX : ROW_PX
  }
  return y
}

function bodyHeight(slots: GridSlot[]): number {
  return slots.reduce(
    (sum, slot) => sum + (slot.kind === 'gap' ? GAP_PX : ROW_PX),
    0
  )
}

function eventGeometry(
  row: ScheduleRow,
  slots: GridSlot[]
): { top: number; height: number } | null {
  const start = parseMinutes(row.starts_at)
  const end = parseMinutes(row.ends_at)
  if (end <= start) return null

  const startHour = Math.floor(start / 60)
  const startIdx = slots.findIndex(
    (slot) => slot.kind === 'hour' && slot.hour === startHour
  )
  if (startIdx === -1) return null

  const offsetInHour = (start % 60) / 60
  const top = slotOffset(slots, startIdx) + offsetInHour * ROW_PX
  const height = Math.max(((end - start) / 60) * ROW_PX, ROW_PX * 0.35)

  return { top, height }
}

/** Posição Y da linha “agora” na faixa da hora corrente (ex.: 03:40 → 40% da linha 03:00). */
function nowLineTop(now: Date, slots: GridSlot[]): number | null {
  if (!slots.length) return null

  const hour = now.getHours()
  const frac = now.getMinutes() / 60
  const hourIdx = slots.findIndex(
    (slot) => slot.kind === 'hour' && slot.hour === hour
  )
  if (hourIdx === -1) return null

  const total = bodyHeight(slots)
  return Math.min(
    slotOffset(slots, hourIdx) + frac * ROW_PX,
    Math.max(total - 2, 0)
  )
}

function useNow(tickMs = 15_000) {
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
  const nowHour = now.getHours()
  const hours = useMemo(
    () => buildAxisHours(schedules, nowHour),
    [schedules, nowHour]
  )
  const slots = useMemo(() => buildSlots(hours), [hours])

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

  const nowTop = useMemo(() => nowLineTop(now, slots), [now, slots])
  const height = bodyHeight(slots)

  if (!schedules.length) {
    return <p className="text-muted-foreground">{SITE.scheduleEmpty}</p>
  }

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

          <div className="relative" style={{ height }}>
            <div
              className="grid h-full"
              style={{ gridTemplateColumns: colTemplate }}
            >
              <div
                className="relative border-r border-border"
                style={{ height }}
                aria-hidden
              >
                {slots.map((slot, index) => {
                  const top = slotOffset(slots, index)
                  if (slot.kind === 'gap') {
                    return (
                      <div
                        key={`gap-label-${index}`}
                        className="absolute right-0 left-0 flex items-center justify-center border-b border-dashed border-border/70 px-1 text-[0.65rem] tracking-[0.2em] text-muted-foreground/70 uppercase"
                        style={{ top, height: GAP_PX }}
                      >
                        ···
                      </div>
                    )
                  }
                  const isNowHour = slot.hour === nowHour
                  return (
                    <div
                      key={slot.hour}
                      className={`absolute right-0 left-0 border-b border-border px-2 pt-1.5 text-sm tabular-nums ${
                        isNowHour
                          ? 'font-semibold text-gold'
                          : 'text-muted-foreground'
                      }`}
                      style={{ top, height: ROW_PX }}
                    >
                      {hourLabel(slot.hour)}
                    </div>
                  )
                })}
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
                    style={{ height }}
                    role="cell"
                  >
                    {rows.map((row) => {
                      const geo = eventGeometry(row, slots)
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

                    {slots.map((slot, index) => {
                      const top = slotOffset(slots, index)
                      if (slot.kind === 'gap') {
                        return (
                          <div
                            key={`${day}-gap-${index}`}
                            className="pointer-events-none absolute right-0 left-0 z-[2] border-b border-dashed border-border/70 bg-muted/20"
                            style={{ top, height: GAP_PX }}
                          />
                        )
                      }
                      return (
                        <div
                          key={`${day}-line-${slot.hour}`}
                          className="pointer-events-none absolute right-0 left-0 z-[3] border-b border-border"
                          style={{ top, height: ROW_PX }}
                        />
                      )
                    })}
                  </div>
                )
              })}
            </div>

            {nowTop !== null ? (
              <div
                className="pointer-events-none absolute right-0 left-0 z-[5] flex items-center"
                style={{ top: nowTop }}
                aria-hidden
              >
                <span className="ml-[4.5rem] size-2 shrink-0 -translate-x-1/2 rounded-full bg-gold shadow-[0_0_8px_rgba(201,162,39,0.55)]" />
                <span className="h-0.5 flex-1 bg-gold shadow-[0_0_8px_rgba(201,162,39,0.45)]" />
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  )
}
