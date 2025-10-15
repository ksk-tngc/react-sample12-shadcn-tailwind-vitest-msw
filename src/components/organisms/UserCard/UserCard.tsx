import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import type { User } from '@/types/api/users';
import { memo } from 'react';

type Props = {
  imgUrl: string;
  user: User;
  onClick?: () => void;
  className?: string;
};

/**
 * ユーザーカード
 */
export const UserCard = memo(({ imgUrl, user, onClick, className }: Props) => {
  return (
    <Card
      className={cn(
        'flex cursor-pointer flex-col items-center gap-y-2.5 py-5 hover:opacity-85 hover:shadow-md',
        className
      )}
      onClick={onClick}
      role="article"
      aria-label={`${user.username}のユーザーカード`}
    >
      <img src={imgUrl} alt={user.username} className="size-40 rounded-full" />
      <dl className="text-center">
        <div>
          <dt className="sr-only">ユーザー名</dt>
          <dd className="font-semibold">{user.username}</dd>
        </div>
        <div>
          <dt className="sr-only">フルネーム</dt>
          <dd className="text-sm font-light">{user.name}</dd>
        </div>
      </dl>
    </Card>
  );
});
