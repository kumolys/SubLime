import type { CapacitorConfig } from '@capacitor/cli';

/** Kumolys SubLime pour Android (téléphone et tablette). */
const config: CapacitorConfig = {
  appId: 'app.kumolys.sublime',
  appName: 'Kumolys SubLime',
  webDir: 'out/mobile',
  android: {
    // Pages servies par l'app sur https://localhost : origine acceptée par le temps réel de
    // Kumolys avec un jeton d'appareil (jamais un cookie).
    allowMixedContent: false,
    captureInput: true,
  },
  server: { androidScheme: 'https', hostname: 'localhost' },
};

export default config;
