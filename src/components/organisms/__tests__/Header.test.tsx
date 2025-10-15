import { Header } from '@/components/organisms/Header';
import { AuthProviderContext } from '@/providers/AuthProvider';
import type { LoginUser } from '@/types/loginUser';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router';
import { toast } from 'sonner';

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

const renderComponent = () => {
  render(
    <MemoryRouter>
      {/* ログインユーザー情報をContextにセット */}
      <AuthProviderContext.Provider value={{ loginUser, setLoginUser: vi.fn() }}>
        <Header />

        {/* ダミーページへのルート */}
        <Routes>
          <Route path="/login" element={<div>Login</div>} />
          <Route path="/" element={<div>Home</div>} />
          <Route path="/users" element={<div>Users</div>} />
          <Route path="/settings" element={<div>Settings</div>} />
        </Routes>
      </AuthProviderContext.Provider>
    </MemoryRouter>
  );
};

// ----------------- テスト ----------------- //

describe('ヘッダー', () => {
  describe('要素とリンク先の確認', () => {
    test('ロゴ', async () => {
      renderComponent();
      const link = screen.getByRole('link', { name: 'ユーザー管理アプリ' });
      expect(link).toBeInTheDocument();
      expect(link).toHaveAttribute('href', '/');
      const user = userEvent.setup();
      await user.click(link);
      expect(screen.getByText('Home')).toBeInTheDocument();
    });
    test('ホーム', async () => {
      renderComponent();
      const link = screen.getByRole('link', { name: 'ホーム' });
      expect(link).toBeInTheDocument();
      expect(link).toHaveAttribute('href', '/');
      const user = userEvent.setup();
      await user.click(link);
      expect(screen.getByText('Home')).toBeInTheDocument();
    });
    test('ユーザー一覧', async () => {
      renderComponent();
      const link = screen.getByRole('link', { name: 'ユーザー一覧' });
      expect(link).toBeInTheDocument();
      expect(link).toHaveAttribute('href', '/users');
      const user = userEvent.setup();
      await user.click(link);
      expect(screen.getByText('Users')).toBeInTheDocument();
    });
    test('設定', async () => {
      renderComponent();
      const link = screen.getByRole('link', { name: '設定' });
      expect(link).toBeInTheDocument();
      expect(link).toHaveAttribute('href', '/settings');
      const user = userEvent.setup();
      await user.click(link);
      expect(screen.getByText('Settings')).toBeInTheDocument();
    });
    test('ログアウト', async () => {
      renderComponent();
      const link = screen.getByText('ログアウト');
      expect(link).toBeInTheDocument();
    });
  });

  describe('ドロワーメニューを開くボタン', () => {
    test('ドロワーメニューが表示される', async () => {
      renderComponent();
      const openDrawerButton = screen.getByRole('button', { name: 'Open the Drawer Menu' });
      const user = userEvent.setup();
      await user.click(openDrawerButton);
      expect(await screen.findByRole('dialog', { name: 'Navigation Menu' })).toBeInTheDocument();
    });
  });

  describe('ログアウト処理', () => {
    test('バックドロップ', async () => {
      renderComponent();
      const link = screen.getByText('ログアウト');
      const user = userEvent.setup();
      await user.click(link);
      expect(await screen.findByTestId('loading-backdrop')).toBeInTheDocument();
    });
    test('ログインページに遷移', async () => {
      renderComponent();
      const link = screen.getByText('ログアウト');
      const user = userEvent.setup();
      await user.click(link);
      expect(await screen.findByText('Login')).toBeInTheDocument();
    });
    test('ログアウト完了のトースト表示', async () => {
      // トースト
      // vitest-setup.ts でモック済み
      renderComponent();
      const link = screen.getByText('ログアウト');
      const user = userEvent.setup();
      await user.click(link);
      await waitFor(() => {
        expect(toast.success).toHaveBeenCalled();
      });
    });
  });
});
