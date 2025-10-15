import { handlers } from '@/mocks/handlers';
import { setupWorker } from 'msw/browser';

// msw のサービスワーカーを作成（ブラウザ環境用）
export const worker = setupWorker(...handlers);
