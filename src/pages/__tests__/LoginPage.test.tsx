import { getUserById500ErrorMockResponse } from '@/mocks/responses/users/error';
import { server } from '@/mocks/server';
import { AuthProvider } from '@/providers/AuthProvider';
import { ThemeProvider } from '@/providers/ThemeProvider';
import { routes } from '@/routes/routes';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { toast } from 'sonner';

// ----------------- モック定義 ----------------- //
// vitest-setup.ts

// ----------------- ヘルパー ----------------- //

/** ルート定義を考慮して<LoginPage>をレンダリングする */
const renderComponent = () => {
  // 非ブラウザ環境なのでメモリ上でルーティングを管理（MemoryRouter）
  const router = createMemoryRouter(routes, {
    initialEntries: ['/login'], // テストはログインページ（<LoginPage>）から開始
  });

  render(
    <ThemeProvider>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </ThemeProvider>
  );
};

/** <LoginPage>のレンダリングとinput項目への入力を行う */
const renderAndType = async (userId: string, password: string) => {
  renderComponent();
  const user = userEvent.setup();
  const userIdTextbox = screen.getByRole('textbox', { name: 'ユーザーID' });
  const passwordTextbox = screen.getByLabelText('パスワード');

  if (userId === '') {
    await user.clear(userIdTextbox);
  } else {
    await user.type(userIdTextbox, userId);
  }
  if (password === '') {
    await user.clear(passwordTextbox);
  } else {
    await user.type(passwordTextbox, password);
  }
  return user;
};

// ----------------- テスト ----------------- //

describe('ログインページ', () => {
  describe('要素の確認', () => {
    test('テーマ切り替えメニュー', () => {
      renderComponent();
      expect(screen.getByRole('button', { name: /Toggle theme/i })).toBeInTheDocument();
    });
    test('ログインフォームタイトル', () => {
      renderComponent();
      expect(screen.getByText('ユーザー管理アプリ')).toBeInTheDocument();
    });
    test('ユーザーID', () => {
      renderComponent();
      expect(screen.getByRole('textbox', { name: 'ユーザーID' })).toBeInTheDocument();
    });
    test('パスワード', () => {
      renderComponent();
      // type="password"がなぜか`getByRole`で取れない..
      expect(screen.getByLabelText('パスワード')).toBeInTheDocument();
    });
    test('ログインボタン', () => {
      renderComponent();
      expect(screen.getByRole('button', { name: 'ログイン' })).toBeInTheDocument();
    });
  });

  describe('テーマ切り替え', () => {
    test('ライトモード', async () => {
      renderComponent();
      const user = userEvent.setup();
      const themeToggleButton = screen.getByRole('button', { name: /Toggle theme/i });
      await user.click(themeToggleButton);
      const lightMenuItem = screen.getByRole('menuitem', { name: 'ライト' });
      await user.click(lightMenuItem);
      expect(document.documentElement).toHaveClass('light');
    });
    test('ダークモード', async () => {
      renderComponent();
      const user = userEvent.setup();
      const themeToggleButton = screen.getByRole('button', { name: /Toggle theme/i });
      await user.click(themeToggleButton);
      const darkMenuItem = screen.getByRole('menuitem', { name: 'ダーク' });
      await user.click(darkMenuItem);
      expect(document.documentElement).toHaveClass('dark');
    });
  });

  describe('ログインボタンの活性・非活性', () => {
    test('ユーザーID・パスワード、両方未入力 -> 非活性', async () => {
      await renderAndType('', '');
      const loginButton = screen.getByRole('button', { name: 'ログイン' });
      expect(loginButton).toBeDisabled();
    });
    test('ユーザーIDのみ入力 -> 非活性', async () => {
      await renderAndType('12345', '');
      const loginButton = screen.getByRole('button', { name: 'ログイン' });
      expect(loginButton).toBeDisabled();
    });
    test('パスワードのみ入力 -> 非活性', async () => {
      await renderAndType('', 'password123');
      const loginButton = screen.getByRole('button', { name: 'ログイン' });
      expect(loginButton).toBeDisabled();
    });
    test('ユーザーID・パスワード、両方入力 -> 活性', async () => {
      await renderAndType('12345', 'password123');
      const loginButton = screen.getByRole('button', { name: 'ログイン' });
      expect(loginButton).toBeEnabled();
    });
  });

  describe('ログインボタン押下時', () => {
    test('ログイン処理中はログインボタン非活性', async () => {
      const user = await renderAndType('1', 'password123');
      const loginButton = screen.getByRole('button', { name: 'ログイン' });
      await user.click(loginButton);
      expect(loginButton).toBeDisabled();
    });
    test('ログイン成功時 -> トップページに遷移し、成功メッセージがトースト表示', async () => {
      const user = await renderAndType('1', 'password123');
      const loginButton = screen.getByRole('button', { name: 'ログイン' });
      await user.click(loginButton);

      // 成功メッセージのトーストが表示されること
      await waitFor(() => {
        expect(toast.success).toHaveBeenCalled();
      });

      // トップページの要素が確認できたら遷移成功
      expect(
        await screen.findByRole('region', { name: 'ログインユーザー情報' })
      ).toBeInTheDocument();
    });

    test('ログイン失敗時 -> 失敗メッセージがトースト表示され、トップページに遷移しない', async () => {
      // エラーレスポンスを使用（msw）
      server.use(getUserById500ErrorMockResponse);

      // console.errorをテスト結果に表示しない
      vi.spyOn(console, 'error').mockImplementation(vi.fn());

      const user = await renderAndType('1', 'password123');
      const loginButton = screen.getByRole('button', { name: 'ログイン' });
      await user.click(loginButton);

      // 失敗メッセージのトーストが表示されていること
      await waitFor(
        () => {
          expect(toast.error).toHaveBeenCalled();
        },
        { timeout: 3000 }
      );

      // ログインページの要素が存在することでトップページに遷移していないことを確認
      await waitFor(() => {
        expect(loginButton).toBeInTheDocument();
      });
    });
  });
});
