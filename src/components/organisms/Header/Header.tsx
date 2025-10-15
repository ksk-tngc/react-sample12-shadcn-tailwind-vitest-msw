import { HeaderDesktopNavigation } from '@/components/organisms/Header/components/HeaderDesktopNavigation';
import { HeaderDrawerNavigation } from '@/components/organisms/Header/components/HeaderDrawerNavigation';
import { HeaderLogo } from '@/components/organisms/Header/components/HeaderLogo';
import type { MenuItem } from '@/types/menuItem';
import { memo, useState } from 'react';

const menuItems: MenuItem[] = [
  { title: 'ホーム', href: '/' },
  { title: 'ユーザー一覧', href: 'users' },
  { title: '設定', href: 'settings' },
];

/**
 * ヘッダー
 */
export const Header = memo(() => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <header className="bg-appbar text-appbar-foreground flex h-15 items-center justify-between py-3 pr-4 pl-6">
        <HeaderLogo />
        <HeaderDesktopNavigation
          menuItems={menuItems}
          onClickDrawerOpenButton={() => setDrawerOpen(true)}
          drawerOpen={drawerOpen}
        />
      </header>

      {/* モバイル用ドロワーメニュー */}
      <HeaderDrawerNavigation menuItems={menuItems} open={drawerOpen} setOpen={setDrawerOpen} />
    </>
  );
});
