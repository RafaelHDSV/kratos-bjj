import { useEffect, useState } from 'react'
import type { Session } from '@supabase/supabase-js'
import { supabase, supabaseConfigured } from '@/lib/supabase/client'

type AdminCheck = { userId: string; isAdmin: boolean }

/**
 * Consulta a allowlist `kratos_admins` (via RPC `kratos_is_admin`). O Auth do
 * projects-v1 é compartilhado: estar logado NÃO significa ser admin do CMS.
 * A barreira real é a RLS no banco; isto só evita mostrar um painel que falharia.
 */
export async function fetchIsAdmin(): Promise<boolean> {
  const { data, error } = await supabase.rpc('kratos_is_admin')
  return !error && data === true
}

export function useAdminSession() {
  const [session, setSession] = useState<Session | null>(null)
  const [authLoading, setAuthLoading] = useState(true)
  const [check, setCheck] = useState<AdminCheck | null>(null)

  useEffect(() => {
    if (!supabaseConfigured) {
      setAuthLoading(false)
      return
    }

    let mounted = true
    void supabase.auth.getSession().then(({ data }) => {
      if (mounted) {
        setSession(data.session)
        setAuthLoading(false)
      }
    })

    const { data: sub } = supabase.auth.onAuthStateChange((_event, next) => {
      setSession(next)
    })

    return () => {
      mounted = false
      sub.subscription.unsubscribe()
    }
  }, [])

  const userId = session?.user.id ?? null

  useEffect(() => {
    if (!userId) return
    let cancelled = false
    void fetchIsAdmin().then((isAdmin) => {
      if (!cancelled) setCheck({ userId, isAdmin })
    })
    return () => {
      cancelled = true
    }
  }, [userId])

  const checked = userId !== null && check?.userId === userId
  const loading = authLoading || (userId !== null && !checked)
  const isAdmin = checked && check?.isAdmin === true

  return { session, loading, isAdmin }
}
