import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from '@/components/ui/empty';
import { PageContainer } from '@/layouts/PageContainer';
import { memo } from 'react';
import { Link } from 'react-router';

/**
 * 404 Not Found ページ
 */
export const NotFoundPage = memo(() => {
  return (
    <PageContainer>
      <Empty>
        <EmptyHeader>
          <EmptyTitle>404 - Not Found</EmptyTitle>
          <EmptyDescription>お探しのページは見つかりませんでした。</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <EmptyDescription>
            <Link to="/" className="text-xs">
              トップページに戻る
            </Link>
          </EmptyDescription>
        </EmptyContent>
      </Empty>
    </PageContainer>
  );
});
