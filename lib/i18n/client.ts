'use client';

import { useState, useEffect, useCallback } from 'react';
import es, { type TranslationKeys } from './es';
import gl from './gl';
import en from './en';
import { type Locale, DEFAULT_LOCALE, SUPPORTED_LOCALES } from '@/lib/types';

const dictionaries: Record<Locale, Record<TranslationKeys, string>> = { es, gl, en };

function readLocaleCookie(): Locale {
  if (typeof document === 'undefined') return DEFAULT_LOCALE;
  const match = document.cookie.match(/(?:^|;\s*)locale=([^;]*)/);
  const val = match?.[1] as Locale | undefined;
  return val && SUPPORTED_LOCALES.includes(val) ? val : DEFAULT_LOCALE;
}

function setLocaleCookie(locale: Locale) {
  document.cookie = `locale=${locale};path=/;max-age=${60 * 60 * 24 * 365};SameSite=Lax`;
}

export function useTranslation() {
  const [locale, setLocaleState] = useState<Locale>(DEFAULT_LOCALE);
  const [t, setT] = useState<Record<TranslationKeys, string>>(dictionaries[DEFAULT_LOCALE]);

  useEffect(() => {
    const stored = readLocaleCookie();
    setLocaleState(stored);
    setT(dictionaries[stored]);
  }, []);

  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleCookie(newLocale);
    setLocaleState(newLocale);
    setT(dictionaries[newLocale]);
  }, []);

  return { t, locale, setLocale };
}
