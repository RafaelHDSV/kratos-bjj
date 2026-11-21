import type { LinkRow, ScheduleRow } from '@/lib/supabase/types'

export const FALLBACK_COPY: Record<string, string> = {
  hero_headline: 'Kratos BJJ',
  hero_sub:
    'Jiu-jitsu em Votorantim — infantil e adulto. Grande inauguração em janeiro de 2027.',
  hero_cta_label: 'Entrar na comunidade WhatsApp',
  vip_title: 'Os fundadores têm condições exclusivas',
  vip_body:
    'Aluno fundador: a partir de R$ 99,00 por mês no plano semestral. Garanta sua vaga na lista VIP pelo WhatsApp.',
  modalities_title: 'Modalidades',
  modalities_body:
    'Turmas infantil e adulto, para iniciantes e praticantes experientes. Kimono e no-gi conforme a grade.',
  benefits_title: 'Mais que luta',
  benefits_body:
    'Disciplina, autoconfiança, defesa pessoal e prevenção ao bullying — transformando foco, corpo e mente através do BJJ.',
  coach_title: 'Professor Rodrigo e equipe',
  coach_body:
    'Liderança do Professor Rodrigo. Acompanhe novidades no Instagram oficial e na comunidade WhatsApp.',
  gallery_title: 'Galeria',
  footer_note:
    'Kratos BJJ · Votorantim (região de Sorocaba) · Inauguração janeiro 2027'
}

export const FALLBACK_LINKS: LinkRow[] = [
  {
    key: 'whatsapp_url',
    url: 'https://chat.whatsapp.com/IvhWz9IdJRlBH5CMuAFqTQ'
  },
  {
    key: 'instagram_url',
    url: 'https://www.instagram.com/kratosbjjvotorantim/'
  },
  { key: 'maps_url', url: '' }
]

export const FALLBACK_SCHEDULES: Omit<ScheduleRow, 'id'>[] = [
  {
    day: 'Segunda',
    cohort: 'Infantil',
    starts_at: '18:00',
    ends_at: '19:00',
    notes: 'Rascunho — confirmar com a academia',
    sort: 10
  },
  {
    day: 'Segunda',
    cohort: 'Adulto',
    starts_at: '19:30',
    ends_at: '21:00',
    notes: 'Rascunho — confirmar com a academia',
    sort: 20
  },
  {
    day: 'Quarta',
    cohort: 'Infantil',
    starts_at: '18:00',
    ends_at: '19:00',
    notes: 'Rascunho — confirmar com a academia',
    sort: 30
  },
  {
    day: 'Quarta',
    cohort: 'Adulto',
    starts_at: '19:30',
    ends_at: '21:00',
    notes: 'Rascunho — confirmar com a academia',
    sort: 40
  },
  {
    day: 'Sexta',
    cohort: 'Adulto',
    starts_at: '19:30',
    ends_at: '21:00',
    notes: 'Rascunho — confirmar com a academia',
    sort: 50
  },
  {
    day: 'Sábado',
    cohort: 'Adulto / Open mat',
    starts_at: '10:00',
    ends_at: '12:00',
    notes: 'Rascunho — confirmar com a academia',
    sort: 60
  }
]
