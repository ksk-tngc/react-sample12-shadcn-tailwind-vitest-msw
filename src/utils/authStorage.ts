import type { LoginUser } from '@/types/loginUser';

export const USER_STORAGE_KEY = 'user_info';

/**
 * 認証情報を管理するユーティリティ
 * - トークン（JWT）もこれで管理する想定
 */
export const authStorage = {
  // ログインユーザー情報の保存
  setUser: (user: LoginUser) => {
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
  },

  // ログインユーザー情報の取得
  getUser: (): LoginUser | null => {
    const userStr = localStorage.getItem(USER_STORAGE_KEY);
    return userStr ? JSON.parse(userStr) : null;
  },

  // ログインユーザー情報の削除
  removeUser: () => {
    localStorage.removeItem(USER_STORAGE_KEY);
  },

  // すべてクリア
  clear: () => {
    localStorage.removeItem(USER_STORAGE_KEY);
  },
};
