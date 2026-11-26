/** Cores de turma no escuro — grade LP e editor admin (texto ≥ AA em fundo). */
export function cohortTone(cohort: string): string {
  const c = cohort.toLowerCase()
  if (/infantil|kids|kid/.test(c)) {
    return 'bg-emerald-900 text-white'
  }
  if (/feminino|mulher/.test(c)) {
    return 'bg-fuchsia-900 text-white'
  }
  if (/nogi|no[\s-]?gi/.test(c)) {
    return 'bg-sky-900 text-white'
  }
  if (/adulto/.test(c)) {
    return 'bg-primary text-primary-foreground'
  }
  return 'bg-secondary text-secondary-foreground ring-1 ring-border'
}

/** Só o fundo — barra do card no admin. */
export function cohortBar(cohort: string): string {
  const c = cohort.toLowerCase()
  if (/infantil|kids|kid/.test(c)) return 'bg-emerald-900'
  if (/feminino|mulher/.test(c)) return 'bg-fuchsia-900'
  if (/nogi|no[\s-]?gi/.test(c)) return 'bg-sky-900'
  if (/adulto/.test(c)) return 'bg-primary'
  return 'bg-secondary'
}
