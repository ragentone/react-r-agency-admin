import { AdminPanel } from '@ui/admin-kit';
import React from 'react';

import { useShopChannels } from '../hooks/use.shop.channels';
import { ShopChannelList } from './ShopChannelList';
import { ShopLoadState } from './ShopLoadState';

export const ShopChannelArea: React.FC = () => {
  const admin = useShopChannels();
  return (
    <>
      {admin.data ? (
        <ShopChannelList
          admin={admin}
          channels={admin.data.channels}
          categories={admin.data.categories}
        />
      ) : (
        <AdminPanel flush={true}>
          <ShopLoadState error={admin.error} onRetry={admin.retry} />
        </AdminPanel>
      )}
    </>
  );
};
