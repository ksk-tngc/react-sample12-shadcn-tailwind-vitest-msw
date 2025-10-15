import { CardHeader, CardTitle } from '@/components/ui/card';
import { memo } from 'react';

/**
 * ログインフォーム（ヘッダ部）
 */
export const LoginFormHeader = memo(() => {
  return (
    <CardHeader className="gap-y-0 border-b">
      <CardTitle className="text-center text-lg tracking-wide">ユーザー管理アプリ</CardTitle>
    </CardHeader>
  );
});
