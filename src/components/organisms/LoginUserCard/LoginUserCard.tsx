import { LoginUserCardImage } from '@/components/organisms/LoginUserCard/components/LoginUserCardImage';
import { LoginUserCardInfoSection } from '@/components/organisms/LoginUserCard/components/LoginUserCardInfoSection';
import { Card } from '@/components/ui/card';
import type { LoginUser } from '@/types/loginUser';
import { memo } from 'react';

type Props = {
  user: LoginUser | null;
};

/**
 * ログインユーザーの情報表示カード
 */
export const LoginUserCard = memo(({ user }: Props) => {
  return (
    <Card
      className="mx-auto grid w-[85%] max-w-sm grid-cols-1 overflow-hidden pt-0 sm:max-w-3xl sm:grid-cols-[--spacing(38)_1fr] sm:items-center sm:pb-0"
      role="region"
      aria-label="ログインユーザー情報"
    >
      <LoginUserCardImage userId={user?.id} userName={user?.username} />
      <LoginUserCardInfoSection user={user} />
    </Card>
  );
});
