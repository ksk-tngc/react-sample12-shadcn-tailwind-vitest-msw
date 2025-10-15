import { UserDetailModalBody } from '@/components/organisms/UserDetailModal/components/UserDetailModalBody';
import { UserDetailModalFooter } from '@/components/organisms/UserDetailModal/components/UserDetailModalFooter';
import { UserDetailModalHeader } from '@/components/organisms/UserDetailModal/components/UserDetailModalHeader';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import type { User } from '@/types/api/users';
import { memo, useEffect, useState, type ChangeEvent } from 'react';

export type FormData = {
  username: string;
  fullname: string;
  email: string;
  phone: string;
};

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user: User;
};

/**
 * ユーザー詳細モーダル
 */
export const UserDetailModal = memo(({ open, onOpenChange, user }: Props) => {
  const [formData, setFormData] = useState<FormData>({} as FormData);

  // フォームデータを設定
  useEffect(() => {
    setFormData({
      username: user.username,
      fullname: user.name,
      email: user.email,
      phone: user.phone,
    });
  }, [user]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <form>
        <DialogContent className="sm:max-w-[435px]" onOpenAutoFocus={(e) => e.preventDefault()}>
          <UserDetailModalHeader />
          <UserDetailModalBody formData={formData} onChange={handleChange} />
          <UserDetailModalFooter userId={user.id} formData={formData} onOpenChange={onOpenChange} />
        </DialogContent>
      </form>
    </Dialog>
  );
});
