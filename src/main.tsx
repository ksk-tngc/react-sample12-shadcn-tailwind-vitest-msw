import { AuthProvider } from '@/providers/AuthProvider.tsx';
import { ThemeProvider } from '@/providers/ThemeProvider.tsx';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { Toaster } from 'sonner';
import { App } from './App.tsx';
import './index.css';

// `npm run dev:msw` で起動した場合、API は MSW でモックする（msw のサービスワーカーを起動する）
if (import.meta.env.VITE_MSW_ENABLED === 'true') {
  const { worker } = await import('@/mocks/browser');
  await worker.start();
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <Toaster />
          <App />
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>
);
