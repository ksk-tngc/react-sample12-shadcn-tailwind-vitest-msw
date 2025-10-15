import { Border } from '@/components/atoms/Border';
import { CloseIconButton } from '@/components/atoms/CloseIconButton';
import { LoadingBackdrop } from '@/components/atoms/LoadingBackdrop';
import { Button } from '@/components/ui/button';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer';
import { useAuth } from '@/hooks/useAuth';
import type { MenuItem } from '@/types/menuItem';
import { memo } from 'react';
import { Link } from 'react-router';

type Props = {
  menuItems: MenuItem[];
  open: boolean;
  setOpen: (open: boolean) => void;
};

/**
 * モバイル用ドロワーメニュー
 */
export const HeaderDrawerNavigation = memo(({ menuItems, open, setOpen }: Props) => {
  const { logout, loading } = useAuth();

  return (
    <>
      <Drawer direction="right" open={open} onOpenChange={setOpen}>
        {/* 画面の端とドロワーの間に隙間を開ける */}
        <DrawerContent className="!fixed !top-2 !right-2 !bottom-2 !w-[calc(100%-(--spacing(4)))] rounded-md px-4 py-2 after:!top-auto min-[431px]:!max-w-65">
          {/* 閉じるボタン */}
          <DrawerClose asChild className="ml-auto">
            <CloseIconButton />
          </DrawerClose>

          <DrawerHeader className="sr-only">
            <DrawerTitle>Navigation Menu</DrawerTitle>
            <DrawerDescription></DrawerDescription>
          </DrawerHeader>

          {/* ナビゲーションメニュー */}
          {menuItems.map((item) => (
            <Button
              key={item.title}
              asChild
              variant="ghost"
              className="w-full"
              onClick={() => setOpen(false)}
            >
              <Link key={item.title} to={item.href} className="w-full">
                {item.title}
              </Link>
            </Button>
          ))}

          {/* ログアウト */}
          <Border />
          <Button
            variant="ghost"
            className="flex w-full justify-start"
            onClick={() => {
              setOpen(false);
              logout();
            }}
          >
            ログアウト
          </Button>
        </DrawerContent>
      </Drawer>

      {/* ログアウト中のバックドロップ */}
      <LoadingBackdrop open={loading} />
    </>
  );
});
