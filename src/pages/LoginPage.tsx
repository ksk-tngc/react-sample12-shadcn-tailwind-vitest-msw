import { LoginForm } from '@/components/organisms/LoginForm';
import { ModeToggle } from '@/components/organisms/ModeToggle';
import { memo } from 'react';

/**
 * ログインページ
 */
export const LoginPage = memo(() => {
  return (
    <>
      {/* テーマ切り替え */}
      <div className="fixed top-5 right-5">
        <ModeToggle />
      </div>

      <div className="grid h-screen place-items-center">
        <LoginForm />
      </div>
    </>
  );
});
