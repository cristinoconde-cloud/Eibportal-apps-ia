import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { getCurrentProfile, getAppsForRole } from '@/lib/data-layer';
import { isDemoMode, DEMO_PROFILE } from '@/lib/demo-data';
import { DashboardContent } from './_components/dashboard-content';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Panel | EIB Portal Apps IA',
};

export default async function DashboardPage() {
  let profile = null;
  let apps: any[] = [];

  if (isDemoMode()) {
    const cookieStore = await cookies();
    const demoAuth = cookieStore.get('demo_auth')?.value;
    if (demoAuth !== 'true') {
      redirect('/login');
    }
    profile = DEMO_PROFILE;
    apps = await getAppsForRole(profile.role);
  } else {
    profile = await getCurrentProfile();
    if (!profile) {
      redirect('/login');
    }
    apps = await getAppsForRole(profile.role);
  }

  return <DashboardContent profile={profile} apps={apps} />;
}
