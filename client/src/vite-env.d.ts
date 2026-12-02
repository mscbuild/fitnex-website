/// <reference types="vite/client" />

export interface ManusPublicConfig {
  projectId?: string;
  oauthPortalUrl?: string;
  apiUrl?: string;
  apiBrowserKey?: string;
}

declare global {
  interface Window {
    __MANUS_CONFIG__?: ManusPublicConfig;
  }
}
