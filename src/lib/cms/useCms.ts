import { useEffect, useState } from 'react'
import {
  FALLBACK_COPY,
  FALLBACK_LINKS,
  FALLBACK_SCHEDULES
} from '@/lib/cms/fallback'
import { supabase, supabaseConfigured } from '@/lib/supabase/client'
import type { LinkRow, ScheduleRow } from '@/lib/supabase/types'

export type CmsState = {
  loading: boolean
  copy: Record<string, string>
  links: Record<string, string>
  schedules: ScheduleRow[]
  fromFallback: boolean
  refresh: () => Promise<void>
}

function linksToMap(rows: LinkRow[]): Record<string, string> {
  return Object.fromEntries(rows.map((r) => [r.key, r.url]))
}

export function useCms(): CmsState {
  const [loading, setLoading] = useState(true)
  const [copy, setCopy] = useState(FALLBACK_COPY)
  const [links, setLinks] = useState(linksToMap(FALLBACK_LINKS))
  const [schedules, setSchedules] = useState<ScheduleRow[]>(
    FALLBACK_SCHEDULES.map((s, i) => ({ ...s, id: `fallback-${i}` }))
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
      const [copyRes, linkRes, scheduleRes] = await Promise.all([
        supabase.from('kratos_site_copy').select('key, value'),
        supabase.from('kratos_links').select('key, url'),
        supabase.from('kratos_schedules').select('*').order('sort')
      ])

      if (copyRes.error || linkRes.error || scheduleRes.error) {
        setFromFallback(true)
        setLoading(false)
        return
      }

      const nextCopy = { ...FALLBACK_COPY }
      for (const row of copyRes.data ?? []) {
        nextCopy[row.key] = row.value
      }

      setCopy(nextCopy)
      setLinks({
        ...linksToMap(FALLBACK_LINKS),
        ...linksToMap(linkRes.data ?? [])
      })
      setSchedules((scheduleRes.data as ScheduleRow[]) ?? [])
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

  return { loading, copy, links, schedules, fromFallback, refresh }
}
