import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.gerhana.adventure.guide',
  appName: 'Gerhana Adventure Guide',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  }
};

export default config;