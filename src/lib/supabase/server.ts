import { createServerClient } from '@supabase/ssr'

export const createClient = () => {
  return createServerClient(
    import.meta.env.VITE_SUPABASE_URL!,
    import.meta.env.VITE_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() { return [] }, // Vite doesn't have server cookies like Next.js
        setAll() {},
      },
    }
  )
}