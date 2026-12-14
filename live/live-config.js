/**
 * ============================================================================
 * CONFIGURAÇÃO DA SEÇÃO LIVE — SHIHTZUZ / CANAL SHIHTZU BRAZIL 🐾🔴
 * ============================================================================
 * Passo a passo completo em: /LIVE-SETUP.md
 *
 * 1. Crie um projeto gratuito (plano Spark, sem cartão) em:
 *    https://console.firebase.google.com/
 * 2. Ative o "Firestore Database" e o "Authentication" (provedor E-mail/Senha).
 * 3. Crie 1 usuário administrador em Authentication -> Users (ex: admin@shihtzuz.com.br)
 *    com a senha que você usará para abrir o painel /live/admin.
 * 4. Copie as chaves do Web App do Firebase e cole no objeto firebaseConfig abaixo.
 *
 * OBS.: Enquanto "apiKey" estiver com o texto padrão "COLE_SUA_API_KEY_AQUI",
 * o sistema funciona automaticamente em MODO DEMONSTRAÇÃO LOCAL (sincronizando
 * abas no mesmo navegador/PC via BroadcastChannel + localStorage) para você
 * testar /live, /live/admin e /live/tela imediatamente!
 * ============================================================================
 */
window.SHIHTZUZ_LIVE_CONFIG = {
  // Configurações do canal / marca exibidas nas telas
  channelName: "ShihTzu Brazil",
  siteDomain: "shihtzuz.com.br",
  livePublicUrl: "https://shihtzuz.com.br/live",
  youtubeLiveUrl: "https://www.youtube.com/@shihtzuz/live",
  // Opcional: OAuth 2.0 Web Client ID do Google Cloud (também pode ser colado direto no painel /live/admin)
  youtubeOAuthClientId: "2144888436-406rjnl08miaponqur4oc0eu896fsvsl.apps.googleusercontent.com",
  storeUrl: "../",

  // Contas Google (com Verificação em Duas Etapas / 2FA do Google) autorizadas a acessar /live/admin
  allowedAdminEmails: [
    "cacanutricortes@gmail.com"
  ],
  adminEmail: "cacanutricortes@gmail.com",

  // Senha usada APENAS no Modo Demonstração Local (antes de colar as chaves do Firebase).
  // Assim que o Firebase for configurado, vale exclusivamente a senha segura do Firebase Auth!
  demoAdminPassword: "shihtzuz-live",

  // Limites e padrões do sistema
  cooldownSeconds: 180,          // Anti-spam: 3 minutos entre envios no mesmo aparelho
  maxSubmissionsPerDevice: 5,    // Anti-spam: máximo de 5 envios por dispositivo em 24h
  defaultIntervalSeconds: 12,    // Tempo fixo padrão de fotos no OBS (ajustável no painel: 5s a 15s)
  maxVideoUploadMB: 28,          // Tamanho máximo bruto do vídeo enviado pelo seguidor (MB)
  maxVideoDurationSec: 30,       // Duração máxima exibida na tela da Live por vídeo (Melhores Momentos até 30s)
  maxImageDimension: 1080,       // Maior lado da foto após compressão no celular (px)
  targetImageQuality: 0.78,      // Qualidade WebP/JPEG inicial (~80 KB a 170 KB por foto)
  maxPhotoDataChars: 420000,     // Teto seguro bem abaixo do limite de 1 MiB do Firestore

  // Configurado com o projeto Firebase gratuito (Spark) "shihtzuz" (southamerica-east1)
  firebaseConfig: {
    apiKey: "AIzaSyDfkQIY15dxYVsiIHeMi4Bqe21JGqBEc7M",
    authDomain: "shihtzuz.firebaseapp.com",
    projectId: "shihtzuz",
    storageBucket: "shihtzuz.firebasestorage.app",
    messagingSenderId: "635325935588",
    appId: "1:635325935588:web:7034401731a74002bce1f1",
    measurementId: "G-YW6365TB16"
  }
};
