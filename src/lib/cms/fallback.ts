import type { GalleryRow, LinkRow, ScheduleRow } from '@/lib/supabase/types'

export const FALLBACK_LINKS: LinkRow[] = [
  {
    key: 'whatsapp_url',
    url: 'https://chat.whatsapp.com/IvhWz9IdJRlBH5CMuAFqTQ'
  },
  {
    key: 'instagram_url',
    url: 'https://www.instagram.com/kratosbjjvotorantim/'
  },
  {
    key: 'maps_url',
    url: 'https://www.google.com/maps/search/?api=1&query=Av.+S%C3%A3o+Jo%C3%A3o%2C+1325+-+Bela+Vista%2C+Votorantim+-+SP'
  }
]

/** Horários BlueFit (temporário — testes na grade). Turmas: Nogi / Adulto / Infantil / Feminino. */
export const FALLBACK_SCHEDULES: Omit<ScheduleRow, 'id'>[] = [
  {
    day: 'Segunda',
    cohort: 'Adulto',
    starts_at: '20:30',
    ends_at: '21:30',
    notes: '',
    sort: 10
  },
  {
    day: 'Terça',
    cohort: 'Infantil',
    starts_at: '06:00',
    ends_at: '07:00',
    notes: '',
    sort: 20
  },
  {
    day: 'Terça',
    cohort: 'Adulto',
    starts_at: '21:00',
    ends_at: '22:00',
    notes: '',
    sort: 30
  },
  {
    day: 'Quarta',
    cohort: 'Nogi',
    starts_at: '20:30',
    ends_at: '21:30',
    notes: '',
    sort: 40
  },
  {
    day: 'Quinta',
    cohort: 'Feminino',
    starts_at: '06:00',
    ends_at: '07:00',
    notes: '',
    sort: 50
  },
  {
    day: 'Quinta',
    cohort: 'Adulto',
    starts_at: '21:00',
    ends_at: '22:00',
    notes: '',
    sort: 60
  },
  {
    day: 'Sexta',
    cohort: 'Adulto',
    starts_at: '21:00',
    ends_at: '22:30',
    notes: '',
    sort: 70
  }
]

/** Foto do professor na LP (não feed do Instagram; sem grade de equipe). */
export const FALLBACK_GALLERY: Omit<GalleryRow, 'id'>[] = [
  {
    url: '/gallery/professor-rodrigo.jpg',
    alt: 'Professor Rodrigo — Kratos BJJ',
    sort: 10
  }
]
