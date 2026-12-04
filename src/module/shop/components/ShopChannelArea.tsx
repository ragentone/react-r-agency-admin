import React from 'react';

import { AdminPage } from '../../admin/ui/AdminPage';
import { AdminPanel } from '../../admin/ui/AdminPanel';
import { useShopChannels } from '../hooks/use.shop.channels';
import { ShopChannelList } from './ShopChannelList';
import { ShopLoadState } from './ShopLoadState';

export const ShopChannelArea: React.FC = () => {
  const admin = useShopChannels();
  return (
    <AdminPage slot="admin-shop-channels">
      <AdminPanel flush={true}>
        {admin.data ? (
          <ShopChannelList
            admin={admin}
            channels={admin.data.channels}
            categories={admin.data.categories}
          />
        ) : (
          <ShopLoadState error={admin.error} onRetry={admin.retry} />
        )}
      </AdminPanel>
    </AdminPage>
  );
};
