import { patchUserById500ErrorMockResponse } from '@/mocks/responses/users/error';
import { server } from '@/mocks/server';
import { AuthProviderContext } from '@/providers/AuthProvider';
import { ThemeProvider } from '@/providers/ThemeProvider';
import { routes } from '@/routes/routes';
import type { LoginUser } from '@/types/loginUser';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { toast } from 'sonner';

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

/** ルート定義を考慮して <UsersPage> をレンダリング */
const renderComponent = (loginUser: LoginUser = adminUser) => {
  // 非ブラウザ環境なのでメモリ上でルーティングを管理（MemoryRouter）
  const router = createMemoryRouter(routes, {
    initialEntries: ['/users'], // テストは <UsersPage> から開始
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

describe('ユーザー一覧ページ', () => {
  describe('要素の確認', () => {
    test('ヘッダー', () => {
      renderComponent();
      expect(screen.getByRole('banner')).toBeInTheDocument();
    });
    test('データ取得中のバックドロップ', async () => {
      renderComponent();
      expect(await screen.findByTestId('loading-backdrop')).toBeInTheDocument();
    });
    describe('ユーザーカード', () => {
      test('カードの数', async () => {
        renderComponent();
        // msw のレスポンスは 3 件
        expect(await screen.findAllByRole('article')).toHaveLength(3);
      });
      test('ユーザー画像', async () => {
        renderComponent();
        const userCard = await screen.findByRole('article', { name: 'Tomのユーザーカード' });
        expect(within(userCard).getByRole('img')).toBeInTheDocument();
      });
      test('ユーザー名', async () => {
        renderComponent();
        const userCard = await screen.findByRole('article', { name: 'Tomのユーザーカード' });
        expect(within(userCard).getByText('Tom')).toBeInTheDocument();
      });
      test('フルネーム', async () => {
        renderComponent();
        const userCard = await screen.findByRole('article', { name: 'Tomのユーザーカード' });
        expect(within(userCard).getByText('Tom Smith')).toBeInTheDocument();
      });
    });
  });

  describe('ユーザー詳細モーダル', () => {
    async function showModal(loginUser: LoginUser = adminUser) {
      renderComponent(loginUser);
      await screen.findAllByRole('article'); // ユーザー一覧のレンダリングを待つ

      const userCard = await screen.findByRole('article', { name: 'Tomのユーザーカード' });
      const user = userEvent.setup();
      await user.click(userCard); // ユーザー詳細モーダル表示
      await screen.findByRole('dialog', { name: 'ユーザー詳細' });
    }

    async function getFields(loginUser: LoginUser = adminUser) {
      await showModal(loginUser);
      const userNameTextBox = screen.getByRole('textbox', {
        name: 'User name',
      }) as HTMLInputElement;
      const fullNameTextBox = screen.getByRole('textbox', {
        name: 'Full name',
      }) as HTMLInputElement;
      const emailTextBox = screen.getByRole('textbox', { name: 'Email' }) as HTMLInputElement;
      const phoneTextBox = screen.getByRole('textbox', { name: 'Phone' }) as HTMLInputElement;
      return { userNameTextBox, fullNameTextBox, emailTextBox, phoneTextBox };
    }

    test('ユーザー詳細モーダルを開く', async () => {
      await showModal();
      expect(screen.getByRole('dialog', { name: 'ユーザー詳細' })).toBeInTheDocument();
    });

    describe('要素と初期表示', () => {
      test('タイトル', async () => {
        await showModal();
        expect(screen.getByRole('heading', { name: 'ユーザー詳細' })).toBeInTheDocument();
      });
      test('説明', async () => {
        await showModal();
        expect(
          screen.getByText('管理者はユーザー情報を編集できます。一般ユーザーは閲覧のみ可能です。')
        ).toBeInTheDocument();
      });
      test('ユーザー名', async () => {
        await showModal();
        const textBox = screen.getByRole('textbox', { name: 'User name' });
        expect(textBox).toBeInTheDocument();
        expect(textBox).toHaveValue('Tom');
      });
      test('フルネーム', async () => {
        await showModal();
        const textBox = screen.getByRole('textbox', { name: 'Full name' });
        expect(textBox).toBeInTheDocument();
        expect(textBox).toHaveValue('Tom Smith');
      });
      test('Email', async () => {
        await showModal();
        const textBox = screen.getByRole('textbox', { name: 'Email' });
        expect(textBox).toBeInTheDocument();
        expect(textBox).toHaveValue('tom@example.com');
      });
      test('電話', async () => {
        await showModal();
        const textBox = screen.getByRole('textbox', { name: 'Phone' });
        expect(textBox).toBeInTheDocument();
        expect(textBox).toHaveValue('111-2222-3333');
      });
      test('キャンセルボタン、更新ボタン（管理者ユーザー）', async () => {
        await showModal();
        expect(screen.getByRole('button', { name: 'キャンセル' })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: '更新' })).toBeInTheDocument();
        expect(screen.queryByRole('button', { name: '閉じる' })).not.toBeInTheDocument();
      });
      test('閉じるボタン（一般ユーザー）', async () => {
        await showModal(generalUser);
        expect(screen.queryByRole('button', { name: 'キャンセル' })).not.toBeInTheDocument();
        expect(screen.queryByRole('button', { name: '更新' })).not.toBeInTheDocument();
        expect(screen.getByRole('button', { name: '閉じる' })).toBeInTheDocument();
      });
    });

    describe('管理者', () => {
      test('テキストボックス入力可', async () => {
        // モーダルのテキストボックスを取得
        const { userNameTextBox, fullNameTextBox, emailTextBox, phoneTextBox } = await getFields();

        expect(userNameTextBox).not.toHaveAttribute('readonly');
        expect(fullNameTextBox).not.toHaveAttribute('readonly');
        expect(emailTextBox).not.toHaveAttribute('readonly');
        expect(phoneTextBox).not.toHaveAttribute('readonly');

        const inputData = {
          userName: 'new user name',
          fullName: 'new full name',
          email: 'new@example.com',
          phone: '999-8888-7777',
        };
        const user = userEvent.setup();
        await user.type(userNameTextBox, inputData.userName);
        await user.type(fullNameTextBox, inputData.fullName);
        await user.type(emailTextBox, inputData.email);
        await user.type(phoneTextBox, inputData.phone);

        // typeは上書きではなく追記
        expect(userNameTextBox.value.endsWith(inputData.userName)).toBeTruthy();
        expect(fullNameTextBox.value.endsWith(inputData.fullName)).toBeTruthy();
        expect(emailTextBox.value.endsWith(inputData.email)).toBeTruthy();
        expect(phoneTextBox.value.endsWith(inputData.phone)).toBeTruthy();
      });
      describe('更新ボタン', () => {
        test('処理中は更新ボタンが非活性', async () => {
          await showModal();
          const updateButton = screen.getByRole('button', { name: '更新' });
          const user = userEvent.setup();
          await user.click(updateButton);
          expect(updateButton).toBeDisabled();
        });
        test('更新成功 -> モーダルが閉じる、成功のトースト表示', async () => {
          await showModal();
          const updateButton = screen.getByRole('button', { name: '更新' });
          const user = userEvent.setup();
          await user.click(updateButton);

          // モーダルが閉じる
          await waitFor(() => {
            expect(screen.queryByRole('dialog', { name: 'ユーザー詳細' })).not.toBeInTheDocument();
          });

          // トースト（成功）
          // vitest-setup.ts でモック済み
          expect(toast.success).toHaveBeenCalled();
        });
        test('更新失敗 -> モーダルが閉じる、失敗のトースト表示', async () => {
          // エラーレスポンス（msw）
          server.use(patchUserById500ErrorMockResponse);

          // エラーログ非表示
          vi.spyOn(console, 'error').mockImplementation(() => {});

          await showModal();
          const updateButton = screen.getByRole('button', { name: '更新' });
          const user = userEvent.setup();
          await user.click(updateButton);

          // モーダルが閉じる
          await waitFor(() => {
            expect(screen.queryByRole('dialog', { name: 'ユーザー詳細' })).not.toBeInTheDocument();
          });

          // トースト（エラー）
          // vitest-setup.ts でモック済み
          expect(toast.error).toHaveBeenCalled();
        });
      });
      test('キャンセルボタン -> モーダルが閉じる', async () => {
        await showModal();
        const cancelButton = screen.getByRole('button', { name: 'キャンセル' });
        const user = userEvent.setup();
        await user.click(cancelButton);

        // モーダルが閉じる
        await waitFor(() => {
          expect(screen.queryByRole('dialog', { name: 'ユーザー詳細' })).not.toBeInTheDocument();
        });
      });
    });

    describe('一般ユーザー', () => {
      test('テキストボックス入力不可', async () => {
        // モーダルのテキストボックスを取得
        const { userNameTextBox, fullNameTextBox, emailTextBox, phoneTextBox } =
          await getFields(generalUser);

        expect(userNameTextBox).toHaveAttribute('readonly');
        expect(fullNameTextBox).toHaveAttribute('readonly');
        expect(emailTextBox).toHaveAttribute('readonly');
        expect(phoneTextBox).toHaveAttribute('readonly');

        const initialValue = {
          userName: userNameTextBox.value,
          fullName: fullNameTextBox.value,
          email: emailTextBox.value,
          phone: phoneTextBox.value,
        };

        const inputData = {
          userName: 'new user name',
          fullName: 'new full name',
          email: 'new@example.com',
          phone: '999-8888-7777',
        };
        const user = userEvent.setup();
        await user.type(userNameTextBox, inputData.userName);
        await user.type(fullNameTextBox, inputData.fullName);
        await user.type(emailTextBox, inputData.email);
        await user.type(phoneTextBox, inputData.phone);

        // valueが変わっていないこと
        expect(userNameTextBox).toHaveValue(initialValue.userName);
        expect(fullNameTextBox).toHaveValue(initialValue.fullName);
        expect(emailTextBox).toHaveValue(initialValue.email);
        expect(phoneTextBox).toHaveValue(initialValue.phone);
      });
      test('閉じるボタン -> モーダルが閉じる', async () => {
        await showModal(generalUser);
        const closeButton = screen.getByRole('button', { name: '閉じる' });
        const user = userEvent.setup();
        await user.click(closeButton);

        // モーダルが閉じる
        await waitFor(() => {
          expect(screen.queryByRole('dialog', { name: 'ユーザー詳細' })).not.toBeInTheDocument();
        });
      });
    });
  });
});
