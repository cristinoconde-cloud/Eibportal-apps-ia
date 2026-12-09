const es = {
  // General
  portalName: 'EIB Portal Apps IA',
  loading: 'Cargando…',
  error: 'Error',
  back: 'Volver',
  backToDashboard: 'Volver al panel',
  retry: 'Reintentar',
  close: 'Cerrar',

  // Demo banner
  demoMode: 'Modo demostración',
  demoBannerText: 'Estás en modo demostración. Los datos son de ejemplo. Define las variables de entorno de Supabase para usar datos reales.',

  // Login
  loginTitle: 'Iniciar sesión',
  loginSubtitle: 'Accede al portal de aplicaciones de IA',
  emailLabel: 'Correo electrónico',
  emailPlaceholder: 'tu@email.com',
  passwordLabel: 'Contraseña',
  passwordPlaceholder: '••••••••',
  loginButton: 'Iniciar sesión',
  loginLoading: 'Iniciando sesión…',
  googleLogin: 'Continuar con Google',
  googleDisabled: 'Google OAuth no configurado',
  loginError: 'Credenciales incorrectas. Inténtalo de nuevo.',
  loginErrorGeneric: 'Ha ocurrido un error. Inténtalo de nuevo.',

  // Dashboard
  dashboardTitle: 'Panel de aplicaciones',
  dashboardSubtitle: 'Selecciona una aplicación para comenzar',
  role: 'Rol',
  logout: 'Cerrar sesión',
  logoutLoading: 'Cerrando sesión…',
  noApps: 'No tienes aplicaciones asignadas a tu rol.',
  noAppsHint: 'Contacta con el administrador para solicitar acceso.',
  errorLoadingApps: 'No se pudieron cargar las aplicaciones.',
  openApp: 'Abrir',

  // Chat / App view
  chatPlaceholder: 'Escribe tu mensaje…',
  chatSend: 'Enviar',
  chatEmpty: 'Escribe un mensaje para comenzar la conversación.',
  chatTyping: 'Generando respuesta…',
  chatMockNotice: 'Las respuestas se generan con IA. Punto de integración listo para Edge Function.',
  appNotFound: 'Aplicación no encontrada',
  appNotFoundText: 'La aplicación que buscas no existe.',
  appForbidden: 'Acceso denegado',
  appForbiddenText: 'No tienes permisos para acceder a esta aplicación.',
  newChat: 'Nueva conversación',

  // Language
  language: 'Idioma',
} as const;

export default es;
export type TranslationKeys = keyof typeof es;
