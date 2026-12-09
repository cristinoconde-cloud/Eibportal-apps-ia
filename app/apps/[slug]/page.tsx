import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { getCurrentProfile, getAppBySlug, hasAppPermission } from '@/lib/data-layer';
import { isDemoMode, DEMO_PROFILE } from '@/lib/demo-data';
import { AppPageContent } from './_components/app-page-content';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Aplicación | EIB Portal Apps IA',
};

export default async function AppPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  let profile = null;

  if (isDemoMode()) {
    const cookieStore = await cookies();
    const demoAuth = cookieStore.get('demo_auth')?.value;
    if (demoAuth !== 'true') {
      redirect(`/login?redirect=/apps/${slug}`);
    }
    profile = DEMO_PROFILE;
  } else {
    profile = await getCurrentProfile();
    if (!profile) {
      redirect(`/login?redirect=/apps/${slug}`);
    }
  }

  const app = await getAppBySlug(slug);

  if (!app) {
    return <AppPageContent profile={profile} app={null} errorType="not-found" />;
  }

  const permitted = await hasAppPermission(profile.role, app.id);

  if (!permitted) {
    return <AppPageContent profile={profile} app={app} errorType="forbidden" />;
  }

  return <AppPageContent profile={profile} app={app} errorType={null} />;
}
