'use client';

import { PortalHeader } from '@/components/portal-header';
import { AppsGrid } from '@/components/apps-grid';
import { useTranslation } from '@/lib/i18n/client';
import type { Profile, App } from '@/lib/types';
import { motion } from 'framer-motion';

interface DashboardContentProps {
  profile: Profile | null;
  apps: App[];
}

export function DashboardContent({ profile, apps }: DashboardContentProps) {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-background">
      <PortalHeader profile={profile} />

      <main className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-display font-bold tracking-tight">
            {t?.dashboardTitle ?? 'Panel de aplicaciones'}
          </h1>
          <p className="mt-1 text-muted-foreground">
            {t?.dashboardSubtitle ?? 'Selecciona una aplicación para comenzar'}
          </p>
        </motion.div>

        <AppsGrid apps={apps ?? []} />
      </main>
    </div>
  );
}
