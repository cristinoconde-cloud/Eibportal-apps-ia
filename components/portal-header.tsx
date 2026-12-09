'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LogOut, Shield, Menu, X } from 'lucide-react';
import { useTranslation } from '@/lib/i18n/client';
import { LanguageSelector } from '@/components/language-selector';
import { DemoBanner } from '@/components/demo-banner';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';
import type { Profile } from '@/lib/types';

interface PortalHeaderProps {
  profile: Profile | null;
}

export function PortalHeader({ profile }: PortalHeaderProps) {
  const { t } = useTranslation();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      // En modo demo: borrar cookie
      document.cookie = 'demo_auth=;path=/;max-age=0';

      // En modo Supabase: signOut
      const { createClient } = await import('@/lib/supabase/client');
      const supabase = createClient();
      if (supabase) {
        await supabase.auth.signOut();
      }

      router.push('/login');
      router.refresh();
    } catch {
      setLoggingOut(false);
    }
  };

  return (
    <>
      <DemoBanner />
      <header className="sticky top-0 z-40 bg-card/80 backdrop-blur-md border-b border-border">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Logo / Nombre */}
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <Shield className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-lg tracking-tight hidden sm:inline">
              {t?.portalName ?? 'EIB Portal Apps IA'}
            </span>
          </div>

          {/* Controles desktop */}
          <div className="hidden md:flex items-center gap-3">
            {profile && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span suppressHydrationWarning>{profile?.email ?? ''}</span>
                <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium">
                  {t?.role ?? 'Rol'}: {profile?.role ?? ''}
                </span>
              </div>
            )}
            <LanguageSelector />
            <ThemeToggle />
            {profile && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                loading={loggingOut}
                className="text-destructive hover:text-destructive"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden lg:inline">{loggingOut ? t?.logoutLoading : t?.logout}</span>
              </Button>
            )}
          </div>

          {/* Botón hamburguesa mobile */}
          <div className="flex md:hidden items-center gap-2">
            <LanguageSelector />
            <Button variant="ghost" size="icon-sm" onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Menú mobile */}
        {mobileOpen && (
          <div className="md:hidden border-t border-border bg-card px-4 py-3 space-y-2">
            {profile && (
              <div className="text-sm text-muted-foreground">
                <p suppressHydrationWarning>{profile?.email ?? ''}</p>
                <p className="text-primary text-xs font-medium mt-1">
                  {t?.role ?? 'Rol'}: {profile?.role ?? ''}
                </p>
              </div>
            )}
            <div className="flex items-center gap-2">
              <ThemeToggle />
              {profile && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleLogout}
                  loading={loggingOut}
                  className="text-destructive"
                >
                  <LogOut className="h-4 w-4" />
                  {loggingOut ? t?.logoutLoading : t?.logout}
                </Button>
              )}
            </div>
          </div>
        )}
      </header>
    </>
  );
}
