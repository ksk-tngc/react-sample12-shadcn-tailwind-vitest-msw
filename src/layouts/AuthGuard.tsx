import { useAuth } from '@/hooks/useAuth';
import { memo, type ReactNode } from 'react';
import { Navigate } from 'react-router';

type Props = {
  children: ReactNode;
};

/**
 * 未ログイン時のルートを保護
 */
export const AuthGuard = memo(({ children }: Props) => {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
});
