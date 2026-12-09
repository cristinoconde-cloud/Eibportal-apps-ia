// ============================================================
// proxy.ts — Sustituye a middleware.ts en Next.js 16.
// Protege /dashboard y /apps/* para usuarios no autenticados.
// Redirige usuarios autenticados desde /login a /dashboard.
// ============================================================

import { type NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';

const PUBLIC_PATHS = ['/login', '/api', '/_next', '/favicon', '/og-image', '/icon-', '/manifest'];

function isDemoMode() {
  return (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Dejar pasar rutas estáticas y API
  if (PUBLIC_PATHS.some((p) => pathname.startsWith(p)) || pathname === '/') {
    return NextResponse.next();
  }

  // ----- Modo demo: gestionar con cookie simple -----
  if (isDemoMode()) {
    const demoAuth = request.cookies.get('demo_auth')?.value;
    const isProtected = pathname.startsWith('/dashboard') || pathname.startsWith('/apps');

    if (isProtected && demoAuth !== 'true') {
      const url = request.nextUrl.clone();
      url.pathname = '/login';
      url.searchParams.set('redirect', pathname);
      return NextResponse.redirect(url);
    }
    return NextResponse.next();
  }

  // ----- Modo Supabase: refrescar sesión -----
  const response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            response.cookies.set(name, value, options);
          });
        },
      },
    }
  );

  const { data: { user } } = await supabase.auth.getUser();
  const isProtected = pathname.startsWith('/dashboard') || pathname.startsWith('/apps');

  if (isProtected && !user) {
    const url = request.nextUrl.clone();
    url.pathname = '/login';
    url.searchParams.set('redirect', pathname);
    return NextResponse.redirect(url);
  }

  // Usuario autenticado en /login -> dashboard
  if (pathname === '/login' && user) {
    const url = request.nextUrl.clone();
    url.pathname = '/dashboard';
    return NextResponse.redirect(url);
  }

  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)'],
};
