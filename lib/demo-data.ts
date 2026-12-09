// ============================================================
// Datos de demostración — se usan cuando las variables de
// entorno de Supabase NO están definidas.
// ============================================================

import type { Profile, App, RolePermission } from './types';

export const DEMO_PROFILE: Profile = {
  id: 'demo-user-001',
  email: 'demo@eib-portal.local',
  full_name: 'Usuario Demo',
  role: 'analista',
};

export const DEMO_APPS: App[] = [
  {
    id: 'app-1',
    slug: 'asistente-documentos',
    name: 'Asistente de documentos',
    description: 'Analiza y resume documentos internos con IA.',
    system_prompt: 'Eres un asistente especializado en análisis de documentos corporativos.',
  },
  {
    id: 'app-2',
    slug: 'generador-informes',
    name: 'Generador de informes',
    description: 'Genera borradores de informes a partir de datos estructurados.',
    system_prompt: 'Eres un redactor de informes profesionales.',
  },
  {
    id: 'app-3',
    slug: 'chatbot-rrhh',
    name: 'Chatbot de RRHH',
    description: 'Responde consultas frecuentes sobre políticas de recursos humanos.',
    system_prompt: 'Eres un asistente de recursos humanos.',
  },
  {
    id: 'app-4',
    slug: 'traductor-ia',
    name: 'Traductor IA',
    description: 'Traduce textos entre español, gallego e inglés con calidad profesional.',
    system_prompt: 'Eres un traductor profesional multilingüe.',
  },
];

export const DEMO_PERMISSIONS: RolePermission[] = [
  { id: 'perm-1', role: 'analista', app_id: 'app-1' },
  { id: 'perm-2', role: 'analista', app_id: 'app-2' },
  { id: 'perm-3', role: 'analista', app_id: 'app-3' },
  { id: 'perm-4', role: 'analista', app_id: 'app-4' },
  { id: 'perm-5', role: 'admin', app_id: 'app-1' },
  { id: 'perm-6', role: 'admin', app_id: 'app-2' },
  { id: 'perm-7', role: 'admin', app_id: 'app-3' },
  { id: 'perm-8', role: 'admin', app_id: 'app-4' },
];

export function isDemoMode(): boolean {
  return (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}
