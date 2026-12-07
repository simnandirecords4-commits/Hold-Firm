import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App.tsx';
import { AuthProvider } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { isNativeCapacitor } from './lib/api';
import './index.css';

if (typeof window !== 'undefined' && !isNativeCapacitor()) {
  registerSW({
    immediate: true,
    onOfflineReady() {
      console.info('HOLDFIRM offline cache ready.');
    },
  });
}

createRoot(document.getElementById('root')!).render(
  <LanguageProvider>
    <AuthProvider>
      <App />
    </AuthProvider>
  </LanguageProvider>
);
