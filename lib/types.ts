// ============================================================
// Tipos centrales del portal EIB
// ============================================================

export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  role: string;
}

export interface App {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  system_prompt: string | null;
}

export interface RolePermission {
  id: string;
  role: string;
  app_id: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export type Locale = 'es' | 'gl' | 'en';

export const SUPPORTED_LOCALES: Locale[] = ['es', 'gl', 'en'];
export const DEFAULT_LOCALE: Locale = 'es';

export const LOCALE_LABELS: Record<Locale, string> = {
  es: 'Español',
  gl: 'Galego',
  en: 'English',
};
