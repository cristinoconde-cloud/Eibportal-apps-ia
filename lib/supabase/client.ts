// Cliente Supabase para el navegador (Client Components)
import { createBrowserClient } from '@supabase/ssr';
import { isDemoMode } from '@/lib/demo-data';

export function createClient() {
  if (isDemoMode()) {
    // En modo demo no podemos crear un cliente real.
    // Devolvemos null; los componentes deben usar la capa de datos que gestiona el modo demo.
    return null;
  }
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
