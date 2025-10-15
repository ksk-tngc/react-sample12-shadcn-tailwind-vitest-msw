import { LoadingBackdrop } from '@/components/atoms/LoadingBackdrop';
import { Button } from '@/components/ui/button';
import {
  NavigationMenu,
  navigationMenuAppBarTriggerStyle,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from '@/components/ui/navigation-menu';
import { useAuth } from '@/hooks/useAuth';
import { cn } from '@/lib/utils';
import type { MenuItem } from '@/types/menuItem';
import { MenuIcon } from 'lucide-react';
import { memo } from 'react';
import { Link } from 'react-router';

type Props = {
  menuItems: MenuItem[];
  onClickDrawerOpenButton: () => void;
  drawerOpen: boolean;
};

/**
 * デスクトップ用ヘッダーメニュー
 */
export const HeaderDesktopNavigation = memo(
  ({ menuItems, onClickDrawerOpenButton, drawerOpen }: Props) => {
    const { logout, loading } = useAuth();

    return (
      <>
        <NavigationMenu viewport={false}>
          {/* ドロワーメニューを開くボタン */}
          <Button
            className={cn(navigationMenuAppBarTriggerStyle(), 'block sm:hidden')}
            onClick={onClickDrawerOpenButton}
            aria-label="Open the Drawer Menu"
            disabled={drawerOpen} // ARIA警告対応
          >
            <MenuIcon className="text-appbar-accent-foreground size-5" />
          </Button>

          {/* ヘッダーメニュー */}
          <NavigationMenuList className="hidden sm:flex">
            {/* メニューアイテム */}
            {menuItems.map((item) => (
              <NavigationMenuItem key={item.title}>
                <NavigationMenuLink asChild className={navigationMenuAppBarTriggerStyle()}>
                  <Link to={item.href}>{item.title}</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}

            {/* ログアウト */}
            <NavigationMenuItem>
              <NavigationMenuLink className={navigationMenuAppBarTriggerStyle()} onClick={logout}>
                ログアウト
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        {/* ログアウト中のバックドロップ */}
        <LoadingBackdrop open={loading} />
      </>
    );
  }
);
