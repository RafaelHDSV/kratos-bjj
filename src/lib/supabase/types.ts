export type ScheduleRow = {
  id: string
  day: string
  cohort: string
  starts_at: string
  ends_at: string
  notes: string
  sort: number
}

export type LinkRow = {
  key: string
  url: string
}

export type GalleryRow = {
  id: string
  url: string
  alt: string
  sort: number
}
