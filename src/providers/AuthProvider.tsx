import type { LoginUser } from '@/types/loginUser';
import { authStorage } from '@/utils/authStorage';
import { createContext, useContext, useState, type ReactNode } from 'react';

type AuthProviderProps = {
  children: ReactNode;
};

type AuthProviderState = {
  loginUser: LoginUser | null;
  setLoginUser: (user: LoginUser | null) => void;
};

export const AuthProviderContext = createContext<AuthProviderState | null>(null);

/**
 * 認証情報（ログインユーザー情報）を提供するプロバイダー
 */
export const AuthProvider = ({ children }: AuthProviderProps) => {
  // ログインユーザー情報。初期値はlocalStorageから取得（未ログイン時はnull）
  const [loginUser, setLoginUser] = useState<LoginUser | null>(() => {
    const savedUser = authStorage.getUser();
    return savedUser;
  });

  const value: AuthProviderState = {
    loginUser,
    setLoginUser,
  };

  return <AuthProviderContext.Provider value={value}>{children}</AuthProviderContext.Provider>;
};

/**
 * Contextを返却するカスタムフック
 */
export const useAuthContext = () => {
  const context = useContext(AuthProviderContext);

  if (!context) throw new Error('useAuthContext must be used within a AuthProvider');

  return context;
};
