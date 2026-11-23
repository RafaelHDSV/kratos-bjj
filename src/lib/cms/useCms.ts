import { useEffect, useState } from 'react'
import {
  FALLBACK_GALLERY,
  FALLBACK_LINKS,
  FALLBACK_SCHEDULES
} from '@/lib/cms/fallback'
import { supabase, supabaseConfigured } from '@/lib/supabase/client'
import type { GalleryRow, LinkRow, ScheduleRow } from '@/lib/supabase/types'

export type CmsState = {
  loading: boolean
  links: Record<string, string>
  schedules: ScheduleRow[]
  gallery: GalleryRow[]
  fromFallback: boolean
  refresh: () => Promise<void>
}

function linksToMap(rows: LinkRow[]): Record<string, string> {
  return Object.fromEntries(rows.map((r) => [r.key, r.url]))
}

export function useCms(): CmsState {
  const [loading, setLoading] = useState(true)
  const [links, setLinks] = useState(linksToMap(FALLBACK_LINKS))
  const [schedules, setSchedules] = useState<ScheduleRow[]>(
    FALLBACK_SCHEDULES.map((s, i) => ({ ...s, id: `fallback-${i}` }))
  )
  const [gallery, setGallery] = useState<GalleryRow[]>(
    FALLBACK_GALLERY.map((g, i) => ({ ...g, id: `fallback-g-${i}` }))
  )
  const [fromFallback, setFromFallback] = useState(true)

  async function refresh() {
    setLoading(true)
    if (!supabaseConfigured) {
      setFromFallback(true)
      setLoading(false)
      return
    }

    try {
      const [linkRes, scheduleRes, galleryRes] = await Promise.all([
        supabase.from('kratos_links').select('key, url'),
        supabase.from('kratos_schedules').select('*').order('sort'),
        supabase.from('kratos_gallery').select('*').order('sort')
      ])

      if (linkRes.error || scheduleRes.error || galleryRes.error) {
        setFromFallback(true)
        setLoading(false)
        return
      }

      setLinks({
        ...linksToMap(FALLBACK_LINKS),
        ...linksToMap(linkRes.data ?? [])
      })
      setSchedules((scheduleRes.data as ScheduleRow[]) ?? [])
      const g = (galleryRes.data as GalleryRow[]) ?? []
      setGallery(
        g.length
          ? g
          : FALLBACK_GALLERY.map((row, i) => ({ ...row, id: `fallback-g-${i}` }))
      )
      setFromFallback(false)
    } catch {
      setFromFallback(true)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void refresh()
  }, [])

  return { loading, links, schedules, gallery, fromFallback, refresh }
}
