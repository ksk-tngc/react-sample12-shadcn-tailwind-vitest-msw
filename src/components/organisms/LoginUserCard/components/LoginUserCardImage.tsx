import { cn } from '@/lib/utils';
import { getUserImageUrl } from '@/utils/user';
import { memo } from 'react';

type Props = {
  userId?: number;
  userName?: string;
  className?: string;
};

/**
 * ログインユーザーの情報表示カード（ユーザー画像）
 */
export const LoginUserCardImage = memo(({ userId, userName, className }: Props) => {
  return (
    <img
      src={getUserImageUrl(userId ?? 1)}
      alt={`${userName}'s image`}
      className={cn('h-48 w-full object-cover sm:h-full', className)}
    />
  );
});
