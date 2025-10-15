import { handlers } from '@/mocks/handlers';
import { setupServer } from 'msw/node';

// msw のモックサーバーを作成（Node.js 環境用）
export const server = setupServer(...handlers);
