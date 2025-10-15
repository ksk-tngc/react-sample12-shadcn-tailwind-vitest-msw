import { useUsersApi } from '@/hooks/useUsersApi';
import {
  getUsers500ErrorMockResponse,
  patchUserById500ErrorMockResponse,
} from '@/mocks/responses/users/error';
import { server } from '@/mocks/server';
import { act, renderHook } from '@testing-library/react';
import { toast } from 'sonner';

// ----------------- モック定義 ----------------- //
// vitest-setup.ts

// ----------------- テスト ----------------- //

describe('カスタムフック（useUsersApi）', () => {
  describe('getUsers()', () => {
    describe('正常系', () => {
      test('取得したユーザー情報がstateに保存される', async () => {
        const { result } = renderHook(useUsersApi);
        await act(() => result.current.getUsers());
        expect(result.current.users).not.toBeNull();
      });
      test('取得失敗トーストが表示されない', async () => {
        const { result } = renderHook(useUsersApi);
        await act(() => result.current.getUsers());
        expect(toast.error).not.toHaveBeenCalled();
      });
    });
    describe('異常系', () => {
      beforeEach(() => {
        // エラーレスポンス（msw）
        server.use(getUsers500ErrorMockResponse);
        // エラーログをテスト結果に出さない
        vi.spyOn(console, 'error').mockImplementation(vi.fn());
      });
      test('取得したユーザー情報がstateに保存されない', async () => {
        const { result } = renderHook(useUsersApi);
        await act(() => result.current.getUsers());
        expect(result.current.users).toBeNull();
      });
      test('取得失敗トーストが表示される', async () => {
        const { result } = renderHook(useUsersApi);
        await act(() => result.current.getUsers());
        expect(toast.error).toHaveBeenCalledWith('ユーザー一覧の取得に失敗しました');
      });
    });
  });
  describe('patchUser()', () => {
    describe('正常系', () => {
      test('成功トーストが表示される', async () => {
        const { result } = renderHook(useUsersApi);
        await act(() => result.current.patchUser(1, {}));
        expect(toast.success).toHaveBeenCalledWith('更新しました');
      });
    });
    describe('異常系', () => {
      beforeEach(() => {
        // エラーレスポンス（msw）
        server.use(patchUserById500ErrorMockResponse);
        // エラーログをテスト結果に出さない
        vi.spyOn(console, 'error').mockImplementation(vi.fn());
      });
      test('失敗トーストが表示される', async () => {
        const { result } = renderHook(useUsersApi);
        await act(() => result.current.patchUser(1, {}));
        expect(toast.error).toHaveBeenCalledWith('ユーザーの更新に失敗しました');
      });
    });
  });
});
