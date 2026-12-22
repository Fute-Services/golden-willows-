// Offline build support. When this app is built into the Hiranandani Fortune City offline app,
// VITE_MEDIA_BASE (e.g. "/media") and VITE_HOME_URL (e.g. "/") are set; videos and 360 tours then load
// from local files. In a normal build these are empty and everything stays exactly as before (online).
export const MEDIA_BASE = (import.meta.env.VITE_MEDIA_BASE as string | undefined) || '';
export const HOME_URL = (import.meta.env.VITE_HOME_URL as string | undefined) || 'https://hiranandanifortunecity.com/';
export const isOfflineBuild = MEDIA_BASE !== '';
export const media = (localPath: string, onlineUrl: string) => (MEDIA_BASE ? `${MEDIA_BASE}/${localPath}` : onlineUrl);
export const ROUTER_BASENAME = import.meta.env.BASE_URL.replace(/\/$/, '') || undefined;
