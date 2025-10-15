import type { FormData } from '@/components/organisms/UserDetailModal/UserDetailModal';
import { Field, FieldGroup, FieldLabel, FieldSet } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/hooks/useAuth';
import { memo, type ChangeEvent } from 'react';

type Props = {
  formData: FormData;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
};

/**
 * ユーザー詳細モーダル（ボディー部）
 */
export const UserDetailModalBody = memo(({ formData, onChange }: Props) => {
  const isAdmin = useAuth().loginUser?.isAdmin ?? false;

  return (
    <div className="w-full">
      <FieldSet>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="username">User name</FieldLabel>
            <Input
              id="username"
              name="username"
              type="text"
              value={formData.username}
              onChange={onChange}
              readOnly={!isAdmin}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="fullname">Full name</FieldLabel>
            <Input
              id="fullname"
              name="fullname"
              type="text"
              value={formData.fullname}
              onChange={onChange}
              readOnly={!isAdmin}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="email">Email</FieldLabel>
            <Input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={onChange}
              readOnly={!isAdmin}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="phone">Phone</FieldLabel>
            <Input
              id="phone"
              name="phone"
              type="text"
              value={formData.phone}
              onChange={onChange}
              readOnly={!isAdmin}
            />
          </Field>
        </FieldGroup>
      </FieldSet>
    </div>
  );
});
