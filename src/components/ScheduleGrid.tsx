import type { ScheduleRow } from '@/lib/supabase/types'

const WEEK_DAYS = [
  'Segunda',
  'Terça',
  'Quarta',
  'Quinta',
  'Sexta',
  'Sábado'
] as const

/** Cores de turma no escuro — contraste alto, sem copiar a paleta Renzo clara. */
function cohortTone(cohort: string): string {
  const c = cohort.toLowerCase()
  if (/infantil|kids|kid/.test(c)) {
    return 'bg-emerald-700 text-emerald-50'
  }
  if (/teen|adolescente/.test(c)) {
    return 'bg-sky-700 text-sky-50'
  }
  if (/feminino|mulher/.test(c)) {
    return 'bg-fuchsia-800 text-fuchsia-50'
  }
  if (/defesa|ginást|ginast/.test(c)) {
    return 'bg-orange-700 text-orange-50'
  }
  if (/open\s*mat|family/.test(c)) {
    return 'bg-violet-800 text-violet-50'
  }
  if (/adulto/.test(c)) {
    return 'bg-primary text-primary-foreground'
  }
  return 'bg-secondary text-secondary-foreground ring-1 ring-border'
}

function formatTime(value: string) {
  return value.slice(0, 5)
}

function slotKey(row: Pick<ScheduleRow, 'starts_at' | 'ends_at'>) {
  return `${formatTime(row.starts_at)}–${formatTime(row.ends_at)}`
}

function todayLabel(): (typeof WEEK_DAYS)[number] | null {
  // JS: 0=Dom … 6=Sáb
  const map: Record<number, (typeof WEEK_DAYS)[number] | null> = {
    0: null,
    1: 'Segunda',
    2: 'Terça',
    3: 'Quarta',
    4: 'Quinta',
    5: 'Sexta',
    6: 'Sábado'
  }
  return map[new Date().getDay()] ?? null
}

function buildSlots(rows: ScheduleRow[]): string[] {
  const keys = new Set<string>()
  for (const row of rows) keys.add(slotKey(row))
  return [...keys].sort((a, b) => a.localeCompare(b, 'pt-BR'))
}

type ScheduleGridProps = {
  schedules: ScheduleRow[]
  doubtsHref?: string
  doubtsLabel?: string
}

export function ScheduleGrid({
  schedules,
  doubtsHref,
  doubtsLabel = 'Dúvidas sobre a turma'
}: ScheduleGridProps) {
  const today = todayLabel()
  const slots = buildSlots(schedules)

  const byDaySlot = new Map<string, ScheduleRow[]>()
  for (const row of schedules) {
    const key = `${row.day}|${slotKey(row)}`
    const list = byDaySlot.get(key) ?? []
    list.push(row)
    byDaySlot.set(key, list)
  }

  if (!schedules.length) {
    return (
      <p className="text-muted-foreground">
        Grade em definição — volte em breve.
      </p>
    )
  }

  return (
    <div>
      <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-3 text-sm font-semibold tracking-[0.3em] text-gold uppercase">
            ( 03 ) — Horários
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
          className="min-w-[52rem] border-y border-border"
          role="table"
          aria-label="Grade de horários semanal"
        >
          <div
            className="grid border-b border-border"
            style={{
              gridTemplateColumns: `7.5rem repeat(${WEEK_DAYS.length}, minmax(6.5rem, 1fr))`
            }}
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
                  className={`px-2 py-4 text-xs font-semibold tracking-[0.18em] uppercase ${
                    isToday ? 'text-foreground' : 'text-muted-foreground'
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

          {slots.map((slot) => (
            <div
              key={slot}
              className="grid border-b border-border last:border-b-0"
              style={{
                gridTemplateColumns: `7.5rem repeat(${WEEK_DAYS.length}, minmax(6.5rem, 1fr))`
              }}
              role="row"
            >
              <div
                className="flex items-start px-2 py-4 text-sm tabular-nums text-muted-foreground"
                role="cell"
              >
                {slot}
              </div>
              {WEEK_DAYS.map((day) => {
                const cells = byDaySlot.get(`${day}|${slot}`) ?? []
                const isToday = day === today
                return (
                  <div
                    key={`${day}-${slot}`}
                    className={`flex flex-col gap-2 px-2 py-3 ${
                      isToday ? 'bg-gold/5' : ''
                    }`}
                    role="cell"
                  >
                    {cells.map((row) => (
                      <div
                        key={row.id}
                        className={`rounded-lg px-2.5 py-2 text-sm leading-snug font-medium ${cohortTone(row.cohort)}`}
                        title={
                          row.notes.trim()
                            ? `${row.cohort} — ${row.notes}`
                            : row.cohort
                        }
                      >
                        <span className="line-clamp-2">{row.cohort}</span>
                      </div>
                    ))}
                  </div>
                )
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
