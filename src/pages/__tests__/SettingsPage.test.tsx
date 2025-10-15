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

/** ルート定義を考慮して <SettingsPage> をレンダリング */
const renderComponent = () => {
  // 非ブラウザ環境なのでメモリ上でルーティングを管理（MemoryRouter）
  const router = createMemoryRouter(routes, {
    initialEntries: ['/settings'], // テストは <SettingsPage> から開始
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

describe('設定ページ', () => {
  describe('要素の確認', () => {
    test('ヘッダー', () => {
      renderComponent();
      expect(screen.getByRole('banner')).toBeInTheDocument();
    });

    describe('テーマエリア', () => {
      test('タイトル', () => {
        renderComponent();
        expect(screen.getByText('テーマ')).toBeInTheDocument();
      });
      test('ラジオボタン', () => {
        renderComponent();
        expect(screen.getByRole('radio', { name: 'ライト' }));
        expect(screen.getByRole('radio', { name: 'ダーク' }));
        expect(screen.getByRole('radio', { name: 'システム' }));
      });
    });
  });

  describe('テーマ切り替え', () => {
    test('ライト', async () => {
      renderComponent();
      const user = userEvent.setup();
      const lightRadio = screen.getByRole('radio', { name: 'ライト' });
      await user.click(lightRadio);
      expect(document.documentElement).toHaveClass('light');
    });
    test('ダーク', async () => {
      renderComponent();
      const user = userEvent.setup();
      const lightRadio = screen.getByRole('radio', { name: 'ダーク' });
      await user.click(lightRadio);
      expect(document.documentElement).toHaveClass('dark');
    });
  });
});
