import { AdminLoadState } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { useTurn } from '../hooks/use-turn';
import { TurnConfig } from './TurnConfig';
import { TurnHints } from './TurnHints';
import { TurnServers } from './TurnServers';
import { TurnTest } from './TurnTest';
import { TurnTiles } from './TurnTiles';

/** Key figures, connection test, servers, configuration and what to improve. */
export const TurnArea: React.FC = () => {
  const { t } = useTranslation('admin-turn');
  const { data, error, refreshing, reload } = useTurn();
  if (!data) return <AdminLoadState error={error ? t('error') : null} onRetry={reload} />;

  return (
    <>
      <TurnTiles status={data} />
      <TurnTest />
      <TurnServers status={data} refreshing={refreshing} onReload={reload} />
      <TurnHints hints={data.hints} />
      <TurnConfig status={data} />
    </>
  );
};
