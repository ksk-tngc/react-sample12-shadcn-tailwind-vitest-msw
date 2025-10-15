import { cn } from '@/lib/utils';
import { memo, type ComponentProps } from 'react';

type Props = {
  className?: ComponentProps<'div'>['className'];
};

/**
 * 水平のボーダー
 */
export const Border = memo(({ className }: Props) => {
  return (
    <div
      className={cn(
        'border-border mx-auto mt-[calc(--spacing(3)-1px)] mb-3 h-px w-[88%] border-t border-dashed',
        className
      )}
    />
  );
});
