import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';
import { memo, type ComponentProps } from 'react';

type Props = ComponentProps<typeof Button>;

/**
 * 閉じるアイコンボタン
 */
export const CloseIconButton = memo(({ variant = 'ghost', size = 'icon', ...props }: Props) => {
  return (
    <Button variant={variant} size={size} aria-label="Close Button" {...props}>
      <X />
    </Button>
  );
});
