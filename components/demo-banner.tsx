'use client';

import { AlertTriangle } from 'lucide-react';
import { useTranslation } from '@/lib/i18n/client';

export function DemoBanner() {
  const { t } = useTranslation();

  // Solo mostrar en modo demo (cliente)
  const isDemo =
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!isDemo) return null;

  return (
    <div className="bg-amber-50 dark:bg-amber-950/40 border-b border-amber-200 dark:border-amber-800 px-4 py-2 text-center text-sm text-amber-800 dark:text-amber-200 flex items-center justify-center gap-2">
      <AlertTriangle className="h-4 w-4 shrink-0" />
      <span>
        <strong>{t?.demoMode ?? 'Modo demostración'}:</strong>{' '}
        {t?.demoBannerText ?? ''}
      </span>
    </div>
  );
}
