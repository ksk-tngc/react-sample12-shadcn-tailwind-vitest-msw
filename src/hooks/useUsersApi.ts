import { useError } from '@/hooks/common/useError';
import { useLoading } from '@/hooks/common/useLoading';
import type { PatchUserRequest, User } from '@/types/api/users';
import { delay } from '@/utils/delay';
import axios from 'axios';
import { useCallback, useState } from 'react';
import { toast } from 'sonner';

/**
 * `/users` のAPIコールに関連するカスタムフック
 */
export const useUsersApi = () => {
  const { loading, setLoading } = useLoading();
  const { hasError, setHasError } = useError();
  const [users, setUsers] = useState<User[] | null>(null);

  /**
   * 全てのユーザーの情報を取得
   * - GET /users
   */
  const getUsers = useCallback(async () => {
    try {
      setLoading(true);
      setHasError(false);

      // NOTE: 処理を遅らせる
      await delay(1000);

      const response = await axios.get<User[]>(`https://jsonplaceholder.typicode.com/users`);

      setUsers(response.data);
    } catch (error) {
      console.error('Failed to fetch users.', error);
      setHasError(true);
      toast.error('ユーザー一覧の取得に失敗しました');
    } finally {
      setLoading(false);
    }
  }, [setHasError, setLoading]);

  /**
   * ユーザー情報の更新
   * - PATCH /users/:id
   */
  const patchUser = useCallback(
    async (userId: number, param: PatchUserRequest) => {
      try {
        setLoading(true);
        setHasError(false);

        // NOTE: 処理を遅らせる
        await delay(1000);

        await axios.patch<User>(`https://jsonplaceholder.typicode.com/users/${userId}`, param);

        toast.success('更新しました');
      } catch (error) {
        console.error('Failed to patch user.', error);
        setHasError(true);
        toast.error('ユーザーの更新に失敗しました');
      } finally {
        setLoading(false);
      }
    },
    [setHasError, setLoading]
  );

  return { getUsers, patchUser, loading, hasError, users };
};
