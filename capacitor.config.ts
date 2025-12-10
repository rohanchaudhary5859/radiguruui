import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.radiguru.app',
  appName: 'Radiguru',
  webDir: 'build',
  server: {
    androidScheme: 'https',
    iosScheme: 'capacitor',
    hostname: 'localhost',
    cleartext: true,
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: '#ffffff',
      showSpinner: true,
      spinnerColor: '#00a8b5',
    },
    StatusBar: {
      style: 'light',
      backgroundColor: '#00a8b5',
    },
  },
};

export default config;
