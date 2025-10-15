import { cn } from '@/lib/utils';
import { memo, type ComponentProps } from 'react';

type Props = ComponentProps<'div'>;

/**
 * 各ページのコンテナ
 */
export const PageContainer = memo(({ children, className, ...props }: Props) => {
  return (
    <div className={cn('p-8', className)} {...props}>
      {children}
    </div>
  );
});
