// NOTE: このファイルの内容が各テストファイル実行前に実行される

import '@testing-library/jest-dom';
import { afterAll, afterEach, beforeAll, vi } from 'vitest';
import { server } from './src/mocks/server';

/** 各テストファイル実行前 */
beforeAll(() => {
  // msw
  server.listen({
    // ハンドラを登録していないリクエストはエラーにする
    onUnhandledRequest: 'error',
  });

  // ----------------- モック定義 ----------------- //

  // delay は待機時間を短くして実際の delay() を呼び出す
  vi.mock('@/utils/delay', async () => {
    const actual = await vi.importActual<typeof import('./src/utils/delay')>('./src/utils/delay');
    return {
      // 実際の delay() を呼ぶ
      delay: vi.fn(() => actual.delay(100)),
    };
  });

  // トースト
  vi.mock('sonner');

  // localStorage は使わない
  vi.mock('@/utils/authStorage');
});

/** 各テストケース実行後 */
afterEach(() => {
  server.resetHandlers(); // msw
  vi.restoreAllMocks(); // spyOnを解除し元の実装に戻す
});

/** 各テストファイル実行後 */
afterAll(() => {
  server.close(); // msw
});
