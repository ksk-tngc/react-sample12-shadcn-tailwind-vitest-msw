import type { FormData } from '@/components/organisms/UserDetailModal/UserDetailModal';
import { Button } from '@/components/ui/button';
import { DialogClose, DialogFooter } from '@/components/ui/dialog';
import { useAuth } from '@/hooks/useAuth';
import { useUsersApi } from '@/hooks/useUsersApi';
import { memo } from 'react';

type Props = {
  userId: number;
  formData: FormData;
  onOpenChange: (open: boolean) => void;
};

/**
 * ユーザー詳細モーダル（フッター部）
 */
export const UserDetailModalFooter = memo(({ userId, formData, onOpenChange }: Props) => {
  const isAdmin = useAuth().loginUser?.isAdmin ?? false;
  const { patchUser, loading } = useUsersApi();

  const handlePatchUser = async () => {
    await patchUser(userId, {
      username: formData.username,
      name: formData.fullname,
      email: formData.email,
      phone: formData.phone,
    });

    onOpenChange(false);
  };

  return (
    <DialogFooter className="mt-2">
      <DialogClose asChild>
        <Button variant="outline">{isAdmin ? 'キャンセル' : '閉じる'}</Button>
      </DialogClose>
      {isAdmin && (
        <Button onClick={handlePatchUser} loading={loading}>
          更新
        </Button>
      )}
    </DialogFooter>
  );
});
