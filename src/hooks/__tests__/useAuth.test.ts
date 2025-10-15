import { useAuth } from '@/hooks/useAuth';
import { getUserById500ErrorMockResponse } from '@/mocks/responses/users/error';
import { server } from '@/mocks/server';
import { AuthProvider, AuthProviderContext } from '@/providers/AuthProvider';
import type { LoginUser } from '@/types/loginUser';
import { USER_STORAGE_KEY } from '@/utils/authStorage';
import { act, renderHook } from '@testing-library/react';
import { useContext } from 'react';
import { toast } from 'sonner';

// ----------------- モック定義 ----------------- //
// vitest-setup.ts

/**
 * React Router の一部をモック
 * `vi.mock()` はホイストされるため、
 * `vi.mock()` の中で参照する変数は `vi.hoisted()` 内で定義する
 * @see https://vitest.dev/api/vi.html
 */
const mocks = vi.hoisted(() => {
  return {
    mockNavigate: vi.fn(),
  };
});

vi.mock(import('react-router'), async (importOriginal) => {
  const mod = await importOriginal();
  return {
    ...mod,
    useNavigate: () => mocks.mockNavigate,
  };
});

// localStorage を使用するため、
// vitest-setup.ts でモックしているモジュールを解除
vi.unmock('@/utils/authStorage');

// ----------------- ライフサイクル ----------------- //

// 各テストケース実行後
afterEach(() => {
  // localStorage クリア
  localStorage.removeItem(USER_STORAGE_KEY);
});

// ----------------- テスト ----------------- //

describe('カスタムフック（useAuth）', () => {
  describe('login()', () => {
    describe('ログイン成功時', () => {
      test('localStorageにログインユーザー情報が格納される', async () => {
        // ログイン
        const { result } = renderHook(useAuth, {
          wrapper: AuthProvider,
        });
        await act(() => result.current.login('1'));

        const loginUserStr = localStorage.getItem(USER_STORAGE_KEY);
        expect(loginUserStr).not.toBeNull();

        const loginUser: LoginUser = JSON.parse(loginUserStr!);
        // MSW のレスポンスと一致
        expect(loginUser.id).toBe(1);
        expect(loginUser.name).toMatch(/tom/i);
        expect(loginUser.username).toMatch(/tom/i);
        expect(loginUser.email).toMatch(/tom/i);
      });

      test('Contextにログインユーザー情報が格納される', async () => {
        // ログイン
        const { result } = renderHook(useAuth, {
          wrapper: AuthProvider,
        });
        await act(() => result.current.login('1'));

        const { result: useContextResult } = renderHook(() => useContext(AuthProviderContext), {
          wrapper: AuthProvider,
        });
        expect(useContextResult.current?.loginUser).not.toBeNull();

        const loginUser = useContextResult.current?.loginUser as LoginUser;
        // MSW のレスポンスと一致
        expect(loginUser.id).toBe(1);
        expect(loginUser.name).toMatch(/tom/i);
        expect(loginUser.username).toMatch(/tom/i);
        expect(loginUser.email).toMatch(/tom/i);
      });

      test('ログイン成功トーストが表示される', async () => {
        // ログイン
        const { result } = renderHook(useAuth, {
          wrapper: AuthProvider,
        });
        await act(() => result.current.login('1'));
        // トーストは vitest-setup.ts でモック済み
        expect(toast.success).toHaveBeenCalledWith('ログインしました');
      });

      test('トップページに遷移する', async () => {
        // ログイン
        const { result } = renderHook(useAuth, {
          wrapper: AuthProvider,
        });
        await act(() => result.current.login('1'));
        expect(mocks.mockNavigate).toHaveBeenCalledWith('/', { replace: true });
      });
    });

    describe('ログイン失敗時', () => {
      // 各テストケース実行前
      beforeEach(() => {
        // エラーレスポンスを使用（msw）
        server.use(getUserById500ErrorMockResponse);
        // エラーログをテスト結果に出さない
        vi.spyOn(console, 'error').mockImplementation(vi.fn());
      });

      test('localStorageにログインユーザー情報が格納されない', async () => {
        // ログイン
        const { result } = renderHook(useAuth, {
          wrapper: AuthProvider,
        });
        await act(() => result.current.login('1'));

        const loginUserStr = localStorage.getItem(USER_STORAGE_KEY);
        expect(loginUserStr).toBeNull();
      });

      test('Contextにログインユーザー情報が格納されない', async () => {
        // ログイン
        const { result } = renderHook(useAuth, {
          wrapper: AuthProvider,
        });
        await act(() => result.current.login('1'));

        const { result: useContextResult } = renderHook(() => useContext(AuthProviderContext), {
          wrapper: AuthProvider,
        });
        expect(useContextResult.current?.loginUser).toBeNull();
      });

      test('ログイン失敗トーストが表示される', async () => {
        // ログイン
        const { result } = renderHook(useAuth, {
          wrapper: AuthProvider,
        });
        await act(() => result.current.login('1'));
        // トーストは vitest-setup.ts でモック済み
        expect(toast.error).toHaveBeenCalledWith('ログインできません');
      });

      test('トップページに遷移しない', async () => {
        // ログイン
        const { result } = renderHook(useAuth, {
          wrapper: AuthProvider,
        });
        await act(() => result.current.login('1'));
        expect(mocks.mockNavigate).not.toHaveBeenCalled();
      });
    });
  });

  describe('logout()', () => {
    // 各テストケース実行前
    beforeEach(async () => {
      // ログインする
      const { result } = renderHook(useAuth, {
        wrapper: AuthProvider,
      });
      await act(() => result.current.login('1'));
    });

    test('localStorageがクリアされる', async () => {
      // ログアウト前は localStorage にログインユーザー情報が保存されている
      expect(localStorage.getItem(USER_STORAGE_KEY)).not.toBeNull();

      // ログアウト
      const { result } = renderHook(useAuth, {
        wrapper: AuthProvider,
      });
      await act(() => result.current.logout());

      expect(localStorage.getItem(USER_STORAGE_KEY)).toBeNull();
    });

    test('Contextがクリアされる', async () => {
      {
        // ログアウト前は Context にログインユーザー情報が保存されている
        const { result } = renderHook(() => useContext(AuthProviderContext), {
          wrapper: AuthProvider,
        });
        expect(result.current?.loginUser).not.toBeNull();
      }

      // ログアウト
      const { result } = renderHook(useAuth, {
        wrapper: AuthProvider,
      });
      await act(() => result.current.logout());

      {
        // ログアウト後は Context がクリアされている
        const { result } = renderHook(() => useContext(AuthProviderContext), {
          wrapper: AuthProvider,
        });
        expect(result.current?.loginUser).toBeNull();
      }
    });

    test('ログアウトのトーストが表示される', async () => {
      // ログアウト
      const { result } = renderHook(useAuth, {
        wrapper: AuthProvider,
      });
      await act(() => result.current.logout());
      expect(toast.success).toBeCalledWith('ログアウトしました');
    });

    test('ログインページに遷移する', async () => {
      // ログアウト
      const { result } = renderHook(useAuth, {
        wrapper: AuthProvider,
      });
      await act(() => result.current.logout());
      expect(mocks.mockNavigate).toBeCalledWith('/login', { replace: true });
    });
  });
});
