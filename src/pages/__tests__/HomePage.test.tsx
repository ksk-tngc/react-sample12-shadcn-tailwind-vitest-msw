import { AuthProviderContext } from '@/providers/AuthProvider';
import { ThemeProvider } from '@/providers/ThemeProvider';
import { routes } from '@/routes/routes';
import type { LoginUser } from '@/types/loginUser';
import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';

// ----------------- テストデータ ----------------- //

const adminUser: LoginUser = {
  id: 1,
  username: 'admin',
  name: 'admin user',
  email: 'admin@example.com',
  phone: '111-2222-3333',
  isAdmin: true,
};

const generalUser: LoginUser = {
  id: 2,
  username: 'general',
  name: 'general user',
  email: 'general@example.com',
  phone: '111-2222-3333',
  isAdmin: false,
};

// ----------------- モック定義 ----------------- //
// vitest-setup.ts

// ----------------- ヘルパー ----------------- //

/** ルート定義を考慮して <HomePage> をレンダリング */
const renderComponent = (loginUser: LoginUser = adminUser) => {
  // 非ブラウザ環境なのでメモリ上でルーティングを管理（MemoryRouter）
  const router = createMemoryRouter(routes, {
    initialEntries: ['/'], // テストは <HomePage> から開始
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

describe('トップページ', () => {
  describe('要素の確認', () => {
    test('ヘッダー', () => {
      renderComponent();
      expect(screen.getByRole('banner')).toBeInTheDocument();
    });

    describe('ログインユーザー情報', () => {
      test('ログインユーザーカード', () => {
        renderComponent();
        expect(screen.getByRole('region', { name: 'ログインユーザー情報' }));
      });
      test('ユーザー画像', () => {
        renderComponent();
        expect(screen.getByRole('img', { name: /admin/i })).toBeInTheDocument();
      });
      describe('ヘッダーテキスト', () => {
        test('管理者ユーザー', () => {
          renderComponent();
          expect(screen.getByText(/ログインユーザー（管理者）/i)).toBeInTheDocument();
        });
        test('一般ユーザー', () => {
          renderComponent(generalUser);
          expect(screen.getByText(/ログインユーザー/i)).toBeInTheDocument();
        });
      });
      test('項目', () => {
        renderComponent();
        expect(screen.getByTestId('user-id')).toHaveTextContent('1');
        expect(screen.getByText('admin')).toBeInTheDocument();
        expect(screen.getByText('admin user')).toBeInTheDocument();
        expect(screen.getByText('admin@example.com')).toBeInTheDocument();
      });
    });
  });
});
