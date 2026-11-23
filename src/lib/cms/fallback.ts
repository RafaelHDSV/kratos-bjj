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

export const FALLBACK_SCHEDULES: Omit<ScheduleRow, 'id'>[] = [
  {
    day: 'Segunda',
    cohort: 'Infantil',
    starts_at: '18:00',
    ends_at: '19:00',
    notes: '',
    sort: 10
  },
  {
    day: 'Segunda',
    cohort: 'Adulto',
    starts_at: '19:30',
    ends_at: '21:00',
    notes: '',
    sort: 20
  },
  {
    day: 'Quarta',
    cohort: 'Infantil',
    starts_at: '18:00',
    ends_at: '19:00',
    notes: '',
    sort: 30
  },
  {
    day: 'Quarta',
    cohort: 'Adulto',
    starts_at: '19:30',
    ends_at: '21:00',
    notes: '',
    sort: 40
  },
  {
    day: 'Sexta',
    cohort: 'Adulto',
    starts_at: '19:30',
    ends_at: '21:00',
    notes: '',
    sort: 50
  },
  {
    day: 'Sábado',
    cohort: 'Adulto / Open mat',
    starts_at: '10:00',
    ends_at: '12:00',
    notes: '',
    sort: 60
  }
]

/** Só fotos de equipe/professor (não feed do Instagram). */
export const FALLBACK_GALLERY: Omit<GalleryRow, 'id'>[] = [
  {
    url: '/gallery/professor-rodrigo.jpg',
    alt: 'Professor Rodrigo — Kratos BJJ',
    sort: 10
  },
  {
    url: '/gallery/equipe.jpg',
    alt: 'Equipe Kratos BJJ',
    sort: 20
  }
]
