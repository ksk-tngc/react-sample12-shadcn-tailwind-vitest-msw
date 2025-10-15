import type { FormData } from '@/components/organisms/LoginForm/LoginForm';
import { CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { memo, type ComponentProps } from 'react';

type Props = {
  formData: FormData;
  onChange: ComponentProps<'input'>['onChange'];
  onSubmit: ComponentProps<'form'>['onSubmit'];
};

/**
 * ログインフォーム（ボディー部）
 */
export const LoginFormBody = memo(({ formData, onChange, onSubmit }: Props) => {
  return (
    <CardContent>
      <form id="login-form" onSubmit={onSubmit}>
        <div className="flex flex-col gap-6">
          {/* ユーザーID */}
          <div className="grid gap-2">
            <Label htmlFor="user-id">ユーザーID</Label>
            <Input
              id="user-id"
              name="userId"
              required
              value={formData.userId}
              onChange={onChange}
            />
          </div>
          {/* パスワード */}
          <div className="grid gap-2">
            <Label htmlFor="password">パスワード</Label>
            <Input
              id="password"
              name="password"
              type="password"
              required
              value={formData.password}
              onChange={onChange}
            />
          </div>
        </div>
      </form>
    </CardContent>
  );
});
