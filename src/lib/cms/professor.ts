export const DEFAULT_PROFESSOR_URL = '/gallery/professor-rodrigo.jpg'
export const DEFAULT_PROFESSOR_ALT = 'Professor Rodrigo — Kratos BJJ'

/** URL vazia → foto padrão do site; valor preenchido sobrescreve. */
export function resolveProfessorUrl(url?: string | null): string {
  const trimmed = url?.trim()
  return trimmed ? trimmed : DEFAULT_PROFESSOR_URL
}

export function resolveProfessorAlt(alt?: string | null): string {
  const trimmed = alt?.trim()
  return trimmed ? trimmed : DEFAULT_PROFESSOR_ALT
}
