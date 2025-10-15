import { LoginUserCard } from '@/components/organisms/LoginUserCard';
import { useAuth } from '@/hooks/useAuth';
import { PageContainer } from '@/layouts/PageContainer';
import { memo } from 'react';

/**
 * トップページ
 */
export const HomePage = memo(() => {
  const { loginUser } = useAuth();

  return (
    <PageContainer className="px-0">
      <LoginUserCard user={loginUser} />
    </PageContainer>
  );
});
