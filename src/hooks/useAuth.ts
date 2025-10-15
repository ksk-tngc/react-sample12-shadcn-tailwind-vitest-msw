import { useError } from '@/hooks/common/useError';
import { useLoading } from '@/hooks/common/useLoading';
import { useAuthContext } from '@/providers/AuthProvider';
import type { User } from '@/types/api/users';
import type { LoginUser } from '@/types/loginUser';
import { authStorage } from '@/utils/authStorage';
import { delay } from '@/utils/delay';
import axios from 'axios';
import { useCallback } from 'react';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';

/**
 * ユーザー認証（ログイン・ログアウト）に関連するカスタムフック
 */
export const useAuth = () => {
  const { loading, setLoading } = useLoading();
  const { hasError, setHasError } = useError();
  const { loginUser, setLoginUser } = useAuthContext();
  const navigate = useNavigate();

  /**
   * ログイン処理
   */
  const login = useCallback(
    async (userId: string) => {
      try {
        setLoading(true);
        setHasError(false);

        // NOTE: 処理を遅らせる
        await delay(1000);

        // NOTE: 実際はログインエンドポイントを使用しトークンを取得する
        const response = await axios.get<User>(
          `https://jsonplaceholder.typicode.com/users/${userId}`
        );

        const user = response.data;
        const tmpLoginUser: LoginUser = {
          ...user,
          isAdmin: user.id === 1, // id:1は管理者とする
        };

        // ログインユーザーの情報をlocalStorageとContextに保存
        authStorage.setUser(tmpLoginUser);
        setLoginUser(tmpLoginUser);

        toast.success('ログインしました');
        navigate('/', { replace: true });
      } catch (error) {
        console.error('Login failed.', error);
        setHasError(true);
        toast.error('ログインできません');
      } finally {
        setLoading(false);
      }
    },
    [navigate, setHasError, setLoading, setLoginUser]
  );

  /**
   * ログアウト処理
   */
  const logout = useCallback(async () => {
    setLoading(true);

    // NOTE: 処理を遅らせる
    await delay(1000);

    // localStorageとContextをクリア
    authStorage.clear();
    setLoginUser(null);

    setLoading(false);
    toast.success('ログアウトしました');
    navigate('/login', { replace: true });
  }, [navigate, setLoading, setLoginUser]);

  /**
   * 認証状態の確認
   */
  const isAuthenticated = useCallback(() => {
    return !!loginUser || !!authStorage.getUser();
  }, [loginUser]);

  return { login, logout, loading, hasError, loginUser, isAuthenticated };
};
