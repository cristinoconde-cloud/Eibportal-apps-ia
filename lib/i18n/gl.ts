import type { TranslationKeys } from './es';

const gl: Record<TranslationKeys, string> = {
  portalName: 'EIB Portal Apps IA',
  loading: 'Cargando…',
  error: 'Erro',
  back: 'Volver',
  backToDashboard: 'Volver ao panel',
  retry: 'Reintentar',
  close: 'Pechar',

  demoMode: 'Modo demostración',
  demoBannerText: 'Estás en modo demostración. Os datos son de exemplo. Define as variables de contorno de Supabase para usar datos reais.',

  loginTitle: 'Iniciar sesión',
  loginSubtitle: 'Accede ao portal de aplicacións de IA',
  emailLabel: 'Correo electrónico',
  emailPlaceholder: 'tu@email.com',
  passwordLabel: 'Contrasinal',
  passwordPlaceholder: '••••••••',
  loginButton: 'Iniciar sesión',
  loginLoading: 'Iniciando sesión…',
  googleLogin: 'Continuar con Google',
  googleDisabled: 'Google OAuth non configurado',
  loginError: 'Credenciais incorrectas. Téntao de novo.',
  loginErrorGeneric: 'Ocorreu un erro. Téntao de novo.',

  dashboardTitle: 'Panel de aplicacións',
  dashboardSubtitle: 'Selecciona unha aplicación para comezar',
  role: 'Rol',
  logout: 'Pechar sesión',
  logoutLoading: 'Pechando sesión…',
  noApps: 'Non tes aplicacións asignadas ao teu rol.',
  noAppsHint: 'Contacta co administrador para solicitar acceso.',
  errorLoadingApps: 'Non se puideron cargar as aplicacións.',
  openApp: 'Abrir',

  chatPlaceholder: 'Escribe a túa mensaxe…',
  chatSend: 'Enviar',
  chatEmpty: 'Escribe unha mensaxe para comezar a conversa.',
  chatTyping: 'Xerando resposta…',
  chatMockNotice: 'As respostas xéranse con IA. Punto de integración listo para Edge Function.',
  appNotFound: 'Aplicación non atopada',
  appNotFoundText: 'A aplicación que buscas non existe.',
  appForbidden: 'Acceso denegado',
  appForbiddenText: 'Non tes permisos para acceder a esta aplicación.',
  newChat: 'Nova conversa',

  language: 'Idioma',
};

export default gl;
