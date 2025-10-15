import { LoginUserCardField } from '@/components/organisms/LoginUserCard/components/LoginUserCardField';
import { LoginUserCardTitle } from '@/components/organisms/LoginUserCard/components/LoginUserCardTitle';
import type { LoginUser } from '@/types/loginUser';
import { memo } from 'react';

type Props = {
  user: LoginUser | null;
};

/**
 * ログインユーザーの情報表示カード（画像以外の情報表示部）
 */
export const LoginUserCardInfoSection = memo(({ user }: Props) => {
  return (
    <div className="px-7 sm:py-4 sm:pr-5 sm:pl-0">
      <LoginUserCardTitle isAdmin={user?.isAdmin} />

      <div className="flex flex-wrap gap-x-8 gap-y-4">
        <LoginUserCardField label="ID" value={user?.id} data-testid="user-id" />
        <LoginUserCardField label="User name" value={user?.username} />
        <LoginUserCardField label="Full name" value={user?.name} fullWidth />
        <LoginUserCardField label="Email" value={user?.email} fullWidth />
      </div>
    </div>
  );
});
