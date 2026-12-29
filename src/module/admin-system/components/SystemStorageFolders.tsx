import { BarList, ChartSection } from '@ui/patterns/chart';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { ISystemStorage } from '../types';

/** The biggest folders of the server disk, so "system and rest" is not a black box. */
export const SystemStorageFolders: React.FC<{
  folders: NonNullable<ISystemStorage['folders']>;
  total: number;
  share: (bytes: number) => string;
}> = ({ folders, total, share }) => {
  const { t } = useTranslation('admin-system');
  if (!folders.largest.length) return null;
  const items = folders.largest.map(({ path, bytes }) => ({
    key: path,
    label: <span className="break-all">{path}</span>,
    value: bytes,
    display: share(bytes),
  }));
  return (
    <ChartSection title={t('system.storage.largest')} text={t('system.storage.largestText')}>
      <BarList items={items} max={total} className="mt-3" />
    </ChartSection>
  );
};
