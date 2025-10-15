import { memo } from 'react';
import { Link } from 'react-router';

/**
 * ヘッダーロゴ
 */
export const HeaderLogo = memo(() => {
  return (
    <h1 className="font-semibold">
      <Link to="/">ユーザー管理アプリ</Link>
    </h1>
  );
});
