import { AuthProviderContext } from '@/providers/AuthProvider';
import { ThemeProvider } from '@/providers/ThemeProvider';
import { routes } from '@/routes/routes';
import type { LoginUser } from '@/types/loginUser';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router';

// ----------------- テストデータ ----------------- //

const loginUser: LoginUser = {
  id: 1,
  username: 'admin',
  name: 'admin user',
  email: 'admin@example.com',
  phone: '111-2222-3333',
  isAdmin: true,
};

// ----------------- モック定義 ----------------- //
// vitest-setup.ts

// ----------------- ヘルパー ----------------- //

/** ルート定義を考慮して <NotFoundPage> をレンダリング */
const renderComponent = () => {
  // 非ブラウザ環境なのでメモリ上でルーティングを管理（MemoryRouter）
  const router = createMemoryRouter(routes, {
    initialEntries: ['/some/invalid/path'], // テストは <NotFoundPage> から開始
  });

  render(
    <ThemeProvider>
      {/* ログインユーザー情報をContextにセット */}
      <AuthProviderContext.Provider value={{ loginUser, setLoginUser: vi.fn() }}>
        <RouterProvider router={router} />
      </AuthProviderContext.Provider>
    </ThemeProvider>
  );
};

// ----------------- テスト ----------------- //

describe('404ページ', () => {
  describe('要素の確認', () => {
    test('ヘッダー', () => {
      renderComponent();
      expect(screen.getByRole('banner')).toBeInTheDocument();
    });
    test('タイトル', () => {
      renderComponent();
      expect(screen.getByText('404 - Not Found')).toBeInTheDocument();
    });
    test('テキスト', () => {
      renderComponent();
      expect(screen.getByText('お探しのページは見つかりませんでした。')).toBeInTheDocument();
    });
    test('トップに戻るリンク', () => {
      renderComponent();
      expect(screen.getByRole('link', { name: 'トップページに戻る' })).toBeInTheDocument();
    });
  });

  describe('トップページに戻るリンク', () => {
    test('トップページに遷移', async () => {
      renderComponent();
      const user = userEvent.setup();
      const link = screen.getByRole('link', { name: 'トップページに戻る' });
      await user.click(link);

      // トップページの要素
      expect(
        await screen.findByRole('region', { name: 'ログインユーザー情報' })
      ).toBeInTheDocument();
    });
  });
});
