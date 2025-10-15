import { ModeRadio } from '@/components/organisms/ModeRadio';
import { PageContainer } from '@/layouts/PageContainer';
import { memo } from 'react';

/**
 * 設定ページ
 */
export const SettingsPage = memo(() => {
  return (
    <PageContainer>
      <ModeRadio />
    </PageContainer>
  );
});
