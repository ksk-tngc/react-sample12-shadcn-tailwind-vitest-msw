import { Button } from '@/components/ui/button';
import { CardFooter } from '@/components/ui/card';
import { memo } from 'react';

type Props = {
  disabled: boolean;
  loading: boolean;
};

/**
 * ログインフォーム（フッター部）
 */
export const LoginFormFooter = memo(({ disabled, loading }: Props) => {
  return (
    <CardFooter className="mt-1">
      <Button
        type="submit"
        form="login-form"
        className="w-full"
        disabled={disabled}
        loading={loading}
      >
        ログイン
      </Button>
    </CardFooter>
  );
});
