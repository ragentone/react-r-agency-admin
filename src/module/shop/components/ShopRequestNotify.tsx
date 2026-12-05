import React from 'react';
import { useTranslation } from 'react-i18next';

import { AdminPanel } from '../../admin/ui/AdminPanel';
import { useShopRequestNotify } from '../hooks/use.shop.request.notify';
import type { IShopRequestNotify } from '../request.types';
import { ShopSwitchRow } from './ShopSwitchRow';

const CHANNELS: (keyof IShopRequestNotify)[] = ['mail', 'push', 'inbox'];

/** Which channels tell the owner about a new request. The customer always gets the mail. */
export const ShopRequestNotify: React.FC = () => {
  const { t } = useTranslation('shop');
  const { settings, error, saving, change } = useShopRequestNotify();
  return (
    <AdminPanel title={t('requests.notify.title')} description={t('requests.notify.description')}>
      <div className="flex flex-col gap-1">
        {CHANNELS.map(channel => (
          <ShopSwitchRow
            key={channel}
            label={t(`requests.notify.${channel}`)}
            error={error}
            checked={settings?.[channel] ?? false}
            disabled={!settings || saving}
            onChange={value => void change(channel, value)}
          />
        ))}
      </div>
    </AdminPanel>
  );
};
