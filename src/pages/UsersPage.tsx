import { LoadingBackdrop } from '@/components/atoms/LoadingBackdrop';
import { UserCard } from '@/components/organisms/UserCard';
import { UserDetailModal } from '@/components/organisms/UserDetailModal';
import { useOpen } from '@/hooks/common/useOpen';
import { useUsersApi } from '@/hooks/useUsersApi';
import { PageContainer } from '@/layouts/PageContainer';
import type { User } from '@/types/api/users';
import { getUserImageUrl } from '@/utils/user';
import { memo, useEffect, useState } from 'react';

/**
 * ユーザー一覧ページ
 */
export const UsersPage = memo(() => {
  const { getUsers, loading, users } = useUsersApi();
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const { open: openModal, setOpen: setOpenModal } = useOpen();

  // 初回表示時、ユーザー一覧取得
  useEffect(() => {
    getUsers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <PageContainer>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(230px,1fr))] gap-4">
          {users?.map((user) => (
            <UserCard
              key={user.id}
              imgUrl={getUserImageUrl(user.id)}
              user={user}
              onClick={() => {
                setSelectedUser(user);
                setOpenModal(true);
              }}
            />
          ))}
        </div>
      </PageContainer>

      {/* データ取得中、ローディングバックドロップ表示 */}
      <LoadingBackdrop open={loading} />

      {/* ユーザー詳細モーダル */}
      {selectedUser !== null && (
        <UserDetailModal open={openModal} onOpenChange={setOpenModal} user={selectedUser} />
      )}
    </>
  );
});
