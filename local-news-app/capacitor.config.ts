import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.example.localnews',
  appName: 'LocalNews',
  webDir: 'out',
  server: {
    url: 'http://192.168.0.249:3000',
    cleartext: true
  }
};

export default config;
