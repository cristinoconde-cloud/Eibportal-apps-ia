'use client';

import { ArrowLeft, ShieldAlert, FileQuestion } from 'lucide-react';
import Link from 'next/link';
import { PortalHeader } from '@/components/portal-header';
import { ChatInterface } from '@/components/chat-interface';
import { useTranslation } from '@/lib/i18n/client';
import { Button } from '@/components/ui/button';
import type { Profile, App } from '@/lib/types';

interface AppPageContentProps {
  profile: Profile | null;
  app: App | null;
  errorType: 'not-found' | 'forbidden' | null;
}

export function AppPageContent({ profile, app, errorType }: AppPageContentProps) {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-background">
      <PortalHeader profile={profile} />

      <main className="max-w-[1200px] mx-auto px-4 sm:px-6 py-6">
        {/* Back button */}
        <Link href="/dashboard" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4">
          <ArrowLeft className="h-4 w-4" />
          {t?.backToDashboard ?? 'Volver al panel'}
        </Link>

        {errorType === 'not-found' && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="h-16 w-16 rounded-2xl bg-muted flex items-center justify-center mb-4">
              <FileQuestion className="h-8 w-8 text-muted-foreground" />
            </div>
            <h2 className="text-2xl font-display font-bold">
              {t?.appNotFound ?? 'Aplicación no encontrada'}
            </h2>
            <p className="mt-2 text-muted-foreground">
              {t?.appNotFoundText ?? 'La aplicación que buscas no existe.'}
            </p>
            <Button asChild variant="outline" className="mt-6">
              <Link href="/dashboard">{t?.backToDashboard ?? 'Volver al panel'}</Link>
            </Button>
          </div>
        )}

        {errorType === 'forbidden' && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="h-16 w-16 rounded-2xl bg-destructive/10 flex items-center justify-center mb-4">
              <ShieldAlert className="h-8 w-8 text-destructive" />
            </div>
            <h2 className="text-2xl font-display font-bold">
              {t?.appForbidden ?? 'Acceso denegado'}
            </h2>
            <p className="mt-2 text-muted-foreground">
              {t?.appForbiddenText ?? 'No tienes permisos para acceder a esta aplicación.'}
            </p>
            <Button asChild variant="outline" className="mt-6">
              <Link href="/dashboard">{t?.backToDashboard ?? 'Volver al panel'}</Link>
            </Button>
          </div>
        )}

        {!errorType && app && (
          <div>
            <div className="mb-4">
              <h1 className="text-2xl font-display font-bold tracking-tight">
                {app?.name ?? ''}
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                {app?.description ?? ''}
              </p>
            </div>
            <ChatInterface app={app} />
          </div>
        )}
      </main>
    </div>
  );
}
