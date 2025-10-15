import type { User } from '@/types/api/users';

/** ログインユーザー情報 */
export type LoginUser = User & {
  isAdmin: boolean;
};
