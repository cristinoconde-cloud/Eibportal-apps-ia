import type { TranslationKeys } from './es';

const en: Record<TranslationKeys, string> = {
  portalName: 'EIB Portal Apps AI',
  loading: 'Loading…',
  error: 'Error',
  back: 'Back',
  backToDashboard: 'Back to dashboard',
  retry: 'Retry',
  close: 'Close',

  demoMode: 'Demo mode',
  demoBannerText: 'You are in demo mode. Data is sample only. Set the Supabase environment variables to use real data.',

  loginTitle: 'Sign in',
  loginSubtitle: 'Access the AI applications portal',
  emailLabel: 'Email',
  emailPlaceholder: 'you@email.com',
  passwordLabel: 'Password',
  passwordPlaceholder: '••••••••',
  loginButton: 'Sign in',
  loginLoading: 'Signing in…',
  googleLogin: 'Continue with Google',
  googleDisabled: 'Google OAuth not configured',
  loginError: 'Invalid credentials. Please try again.',
  loginErrorGeneric: 'An error occurred. Please try again.',

  dashboardTitle: 'Applications dashboard',
  dashboardSubtitle: 'Select an application to get started',
  role: 'Role',
  logout: 'Sign out',
  logoutLoading: 'Signing out…',
  noApps: 'No applications are assigned to your role.',
  noAppsHint: 'Contact your administrator to request access.',
  errorLoadingApps: 'Could not load applications.',
  openApp: 'Open',

  chatPlaceholder: 'Type your message…',
  chatSend: 'Send',
  chatEmpty: 'Type a message to start the conversation.',
  chatTyping: 'Generating response…',
  chatMockNotice: 'Responses are generated with AI. Integration point ready for Edge Function.',
  appNotFound: 'Application not found',
  appNotFoundText: 'The application you are looking for does not exist.',
  appForbidden: 'Access denied',
  appForbiddenText: 'You do not have permission to access this application.',
  newChat: 'New conversation',

  language: 'Language',
};

export default en;
