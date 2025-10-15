import { LoginFormBody } from '@/components/organisms/LoginForm/components/LoginFormBody';
import { LoginFormFooter } from '@/components/organisms/LoginForm/components/LoginFormFooter';
import { LoginFormHeader } from '@/components/organisms/LoginForm/components/LoginFormHeader';
import { Card } from '@/components/ui/card';
import { useAuth } from '@/hooks/useAuth';
import { memo, useState, type ChangeEvent, type FormEvent } from 'react';

export type FormData = {
  userId: string;
  password: string;
};

const initialFormData: FormData = {
  userId: '',
  password: '',
};

/**
 * ログインフォーム
 */
export const LoginForm = memo(() => {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const { login, loading } = useAuth();

  /** フォームの入力項目のonChangeイベントハンドラー */
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  /** フォームのonSubmitのイベントハンドラー */
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    login(formData.userId);
  };

  return (
    <Card className="w-[85%] max-w-sm">
      <LoginFormHeader />
      <LoginFormBody formData={formData} onChange={handleChange} onSubmit={handleSubmit} />
      <LoginFormFooter disabled={!formData.userId || !formData.password} loading={loading} />
    </Card>
  );
});
