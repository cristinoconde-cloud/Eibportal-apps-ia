// ============================================================
// Capa de acceso a datos — centraliza todas las consultas.
// En modo demo devuelve datos en memoria.
// Con Supabase configurado, consulta las tablas reales.
// ============================================================

import type { Profile, App } from './types';
import { isDemoMode, DEMO_PROFILE, DEMO_APPS, DEMO_PERMISSIONS } from './demo-data';
import { createServerSupabaseClient } from './supabase/server';

// ---- Perfil del usuario autenticado ----

export async function getCurrentProfile(): Promise<Profile | null> {
  if (isDemoMode()) return DEMO_PROFILE;

  const supabase = await createServerSupabaseClient();
  if (!supabase) return null;

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const { data } = await supabase
    .from('profiles')
    .select('id, email, full_name, role')
    .eq('id', user.id)
    .single();

  return (data as Profile) ?? null;
}

// ---- Apps permitidas según rol ----

export async function getAppsForRole(role: string): Promise<App[]> {
  if (isDemoMode()) {
    const allowedIds = DEMO_PERMISSIONS
      .filter((p) => p.role === role)
      .map((p) => p.app_id);
    return DEMO_APPS.filter((a) => allowedIds.includes(a.id));
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) return [];

  const { data: permissions } = await supabase
    .from('role_permissions')
    .select('app_id')
    .eq('role', role);

  if (!permissions || permissions.length === 0) return [];

  const appIds = permissions.map((p: any) => p.app_id);
  const { data: apps } = await supabase
    .from('apps')
    .select('id, slug, name, description, system_prompt')
    .in('id', appIds);

  return (apps as App[]) ?? [];
}

// ---- App individual por slug ----

export async function getAppBySlug(slug: string): Promise<App | null> {
  if (isDemoMode()) {
    return DEMO_APPS.find((a) => a.slug === slug) ?? null;
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) return null;

  const { data } = await supabase
    .from('apps')
    .select('id, slug, name, description, system_prompt')
    .eq('slug', slug)
    .single();

  return (data as App) ?? null;
}

// ---- Verificar permiso de app para un rol ----

export async function hasAppPermission(role: string, appId: string): Promise<boolean> {
  if (isDemoMode()) {
    return DEMO_PERMISSIONS.some((p) => p.role === role && p.app_id === appId);
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) return false;

  const { data } = await supabase
    .from('role_permissions')
    .select('id')
    .eq('role', role)
    .eq('app_id', appId)
    .limit(1);

  return (data?.length ?? 0) > 0;
}

// ---- Autenticación: comprobar sesión ----

export async function isAuthenticated(): Promise<boolean> {
  if (isDemoMode()) return false; // se gestiona con cookie demo

  const supabase = await createServerSupabaseClient();
  if (!supabase) return false;

  const { data: { user } } = await supabase.auth.getUser();
  return !!user;
}
