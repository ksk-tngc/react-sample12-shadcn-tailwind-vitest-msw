import { Loader2 } from 'lucide-react';
import { memo } from 'react';

type Props = {
  open: boolean;
  message?: string;
};

/**
 * ローディングスピナーのバックドロップ
 */
export const LoadingBackdrop = memo(({ open, message }: Props) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-800/50 backdrop-blur-lg"
      data-testid="loading-backdrop"
    >
      <div className="flex flex-col items-center gap-4">
        <Loader2 className="text-primary h-12 w-12 animate-spin" />
        {message && <p className="text-muted-foreground text-sm">{message}</p>}
      </div>
    </div>
  );
});
