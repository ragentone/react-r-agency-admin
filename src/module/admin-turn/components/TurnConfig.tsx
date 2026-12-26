import { AdminCopyValue, AdminKeyValue, AdminSection } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { ITurnStatus } from '../types';

/** The configuration of the runtime, read only. The password itself never gets here. */
export const TurnConfig: React.FC<{ status: ITurnStatus }> = ({ status }) => {
  const { t } = useTranslation('admin-turn');
  const urls = (kind: 'stun' | 'turn') => {
    const list = status.servers.filter(server => server.scheme.startsWith(kind));
    if (!list.length) return t('state.missing');
    return list.map(server => <AdminCopyValue key={server.url} value={server.url} />);
  };
  return (
    <AdminSection title={t('config.title')} description={t('config.text')}>
      <AdminKeyValue
        items={[
          { label: t('config.stun'), value: urls('stun') },
          { label: t('config.turn'), value: urls('turn') },
          {
            label: t('config.password'),
            value: t(status.hasPassword ? 'config.set' : 'state.missing'),
          },
        ]}
      />
    </AdminSection>
  );
};
