import { Header } from '@/components/organisms/Header';
import { memo } from 'react';
import { Outlet } from 'react-router';

/**
 * ヘッダーありレイアウト
 */
export const HeaderLayout = memo(() => {
  return (
    <>
      <Header />
      <Outlet />
    </>
  );
});
