import { Suspense } from 'react';
import { LoginForm } from '@/components/login-form';

export const metadata = {
  title: 'Iniciar sesión | EIB Portal Apps IA',
};

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-muted-foreground">Cargando…</div>}>
      <LoginForm />
    </Suspense>
  );
}
