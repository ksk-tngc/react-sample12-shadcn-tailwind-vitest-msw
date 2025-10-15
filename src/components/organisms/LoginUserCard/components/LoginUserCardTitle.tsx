import { Border } from '@/components/atoms/Border';
import { memo } from 'react';

type Props = {
  isAdmin?: boolean;
};

/**
 * ログインユーザーの情報表示カード（タイトル部）
 */
export const LoginUserCardTitle = memo(({ isAdmin = false }: Props) => {
  return (
    <>
      <div className="text-sm font-semibold tracking-wide">
        ログインユーザー{isAdmin ? '（管理者）' : '（一般）'}
      </div>
      <Border className="w-full pb-1" />
    </>
  );
});
