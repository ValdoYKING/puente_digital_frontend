// lib/supabase/client.ts
import { createBrowserClient } from '@supabase/ssr'

// Creamos un cliente de Supabase para el NAVEGADOR
// Este cliente podrá acceder a la sesión del usuario (cookies)
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}
