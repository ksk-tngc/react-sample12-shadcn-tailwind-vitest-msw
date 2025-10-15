import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * @see {@link https://ui.shadcn.com/docs/components-json#aliases aliases.lib}
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
