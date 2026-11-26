/** Cores de turma no escuro — grade LP e editor admin. */
export function cohortTone(cohort: string): string {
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

/** Só o fundo — barra do card no admin. */
export function cohortBar(cohort: string): string {
  const c = cohort.toLowerCase()
  if (/infantil|kids|kid/.test(c)) return 'bg-emerald-700'
  if (/feminino|mulher/.test(c)) return 'bg-fuchsia-800'
  if (/nogi|no[\s-]?gi/.test(c)) return 'bg-sky-700'
  if (/adulto/.test(c)) return 'bg-primary'
  return 'bg-secondary'
}
