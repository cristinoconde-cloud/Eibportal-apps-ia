import { cookies } from 'next/headers';
import es, { type TranslationKeys } from './es';
import gl from './gl';
import en from './en';
import { type Locale, DEFAULT_LOCALE, SUPPORTED_LOCALES } from '@/lib/types';

const dictionaries: Record<Locale, Record<TranslationKeys, string>> = { es, gl, en };

export function getDictionary(locale: Locale): Record<TranslationKeys, string> {
  return dictionaries[locale] ?? dictionaries[DEFAULT_LOCALE];
}

export async function getServerLocale(): Promise<Locale> {
  try {
    const cookieStore = await cookies();
    const raw = cookieStore.get('locale')?.value as Locale | undefined;
    if (raw && SUPPORTED_LOCALES.includes(raw)) return raw;
  } catch {
    // cookies() may throw outside request context
  }
  return DEFAULT_LOCALE;
}

export type { TranslationKeys };
