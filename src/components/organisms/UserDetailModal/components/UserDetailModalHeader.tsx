import { DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { memo } from 'react';

/**
 * ユーザー詳細モーダル（ヘッダー部）
 */
export const UserDetailModalHeader = memo(() => {
  return (
    <DialogHeader>
      <DialogTitle>ユーザー詳細</DialogTitle>
      <DialogDescription>
        管理者はユーザー情報を編集できます。一般ユーザーは閲覧のみ可能です。
      </DialogDescription>
    </DialogHeader>
  );
});
