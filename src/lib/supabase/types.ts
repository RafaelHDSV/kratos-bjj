export type SiteCopyRow = {
  key: string
  value: string
  updated_at: string
}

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

export type Database = {
  public: {
    Tables: {
      kratos_site_copy: {
        Row: SiteCopyRow
        Insert: Omit<SiteCopyRow, 'updated_at'> & { updated_at?: string }
        Update: Partial<SiteCopyRow>
      }
      kratos_schedules: {
        Row: ScheduleRow
        Insert: Omit<ScheduleRow, 'id'> & { id?: string }
        Update: Partial<ScheduleRow>
      }
      kratos_links: {
        Row: LinkRow
        Insert: LinkRow
        Update: Partial<LinkRow>
      }
    }
  }
}
