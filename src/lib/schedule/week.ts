export const WEEK_DAYS = [
  'Domingo',
  'Segunda',
  'Terça',
  'Quarta',
  'Quinta',
  'Sexta',
  'Sábado'
] as const

export type WeekDay = (typeof WEEK_DAYS)[number]

export const COHORT_PRESETS = [
  'Nogi',
  'Adulto',
  'Infantil',
  'Feminino'
] as const

export function dayRank(day: string) {
  const i = WEEK_DAYS.indexOf(day as WeekDay)
  return i === -1 ? 99 : i
}

export function todayLabel(): WeekDay | null {
  // JS: 0=Dom … 6=Sáb
  const map: Record<number, WeekDay> = {
    0: 'Domingo',
    1: 'Segunda',
    2: 'Terça',
    3: 'Quarta',
    4: 'Quinta',
    5: 'Sexta',
    6: 'Sábado'
  }
  return map[new Date().getDay()] ?? null
}
