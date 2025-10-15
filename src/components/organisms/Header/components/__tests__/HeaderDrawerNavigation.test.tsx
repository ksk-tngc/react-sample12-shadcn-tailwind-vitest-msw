import { HeaderDrawerNavigation } from '@/components/organisms/Header/components/HeaderDrawerNavigation';
import { AuthProviderContext } from '@/providers/AuthProvider';
import type { LoginUser } from '@/types/loginUser';
import type { MenuItem } from '@/types/menuItem';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';

// ----------------- テストデータ ----------------- //

const loginUser: LoginUser = {
  id: 1,
  username: 'admin',
  name: 'admin user',
  email: 'admin@example.com',
  phone: '111-2222-3333',
  isAdmin: true,
};

const menuItems: MenuItem[] = [
  { title: 'メニュー1', href: 'menu1' },
  { title: 'メニュー2', href: 'menu2' },
];

// ----------------- モック定義 ----------------- //
// vitest-setup.ts

// NOTE:
// ドロワーで使用している Vaul（https://vaul.emilkowal.ski/）は Pointer Events API を
// 使用しているが、Happy DOM / JSDOM は Pointer Events API 未サポート。
// console.error が出力されるため、このテストでは Mock する。
console.error = vi.fn();

// useAuth の一部をモック
const mocks = vi.hoisted(() => {
  return {
    logout: vi.fn(),
  };
});

vi.mock(import('@/hooks/useAuth'), async (importOriginal) => {
  const mod = await importOriginal();
  return {
    ...mod,
    useAuth: () => {
      const original = mod.useAuth();
      return {
        ...original,
        logout: mocks.logout,
      };
    },
  };
});

const mockSetOpen = vi.fn();

// ----------------- ヘルパー ----------------- //

const renderComponent = () => {
  render(
    <MemoryRouter>
      {/* ログインユーザー情報をContextにセット */}
      <AuthProviderContext.Provider value={{ loginUser, setLoginUser: vi.fn() }}>
        <HeaderDrawerNavigation open={true} setOpen={mockSetOpen} menuItems={menuItems} />
      </AuthProviderContext.Provider>
    </MemoryRouter>
  );
};

// ----------------- テスト ----------------- //

describe('モバイル用ドロワーメニュー', () => {
  describe('閉じるボタン', () => {
    test('クリック時 -> setOpen(false)', async () => {
      renderComponent();
      const closeButton = screen.getByRole('button', { name: /close button/i });
      const user = userEvent.setup();
      await user.click(closeButton);
      expect(mockSetOpen).toHaveBeenCalledWith(false);
    });
  });
  describe('メニューリンク', () => {
    test('要素とリンク先', async () => {
      renderComponent();
      expect(screen.getAllByRole('link')).toHaveLength(2);
      const link1 = screen.getByRole('link', { name: /メニュー1/i });
      const link2 = screen.getByRole('link', { name: /メニュー2/i });
      expect(link1).toHaveAttribute('href', '/menu1');
      expect(link2).toHaveAttribute('href', '/menu2');
    });
    test('クリック時 -> setOpen(false)', async () => {
      renderComponent();
      const link = screen.getByRole('link', { name: /メニュー1/i });
      const user = userEvent.setup();
      await user.click(link);
      expect(mockSetOpen).toHaveBeenCalledWith(false);
    });
  });
  describe('ログアウトボタン', () => {
    test('クリック時 -> ログアウト処理が呼ばれる', async () => {
      renderComponent();
      const logoutButton = screen.getByRole('button', { name: 'ログアウト' });
      const user = userEvent.setup();
      await user.click(logoutButton);
      expect(mocks.logout).toHaveBeenCalled();
    });
  });
});
