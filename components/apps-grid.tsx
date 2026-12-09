'use client';

import { PackageOpen } from 'lucide-react';
import { useTranslation } from '@/lib/i18n/client';
import { AppCard } from '@/components/app-card';
import type { App } from '@/lib/types';

interface AppsGridProps {
  apps: App[];
}

export function AppsGrid({ apps }: AppsGridProps) {
  const { t } = useTranslation();

  if (!apps || apps.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="h-16 w-16 rounded-2xl bg-muted flex items-center justify-center mb-4">
          <PackageOpen className="h-8 w-8 text-muted-foreground" />
        </div>
        <p className="text-lg font-medium text-foreground">
          {t?.noApps ?? 'No tienes aplicaciones asignadas a tu rol.'}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          {t?.noAppsHint ?? 'Contacta con el administrador para solicitar acceso.'}
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {apps.map((app: App, idx: number) => (
        <AppCard key={app?.id ?? idx} app={app} index={idx} />
      ))}
    </div>
  );
}
