import { cn } from '@/lib/utils';
import { memo, type ComponentProps } from 'react';

type Props = {
  label: string;
  value?: string | number;
  fullWidth?: boolean;
} & ComponentProps<'div'>;

/**
 * ログインユーザーの情報表示カード（表示項目）
 */
export const LoginUserCardField = memo(
  ({ label, value, fullWidth = false, className, ...props }: Props) => {
    return (
      <div className={cn('flex flex-col', fullWidth && 'col-span-full', className)} {...props}>
        <span className="text-sm font-semibold tracking-wide">{label}</span>
        <span className="font-light tracking-wide">{value}</span>
      </div>
    );
  }
);
