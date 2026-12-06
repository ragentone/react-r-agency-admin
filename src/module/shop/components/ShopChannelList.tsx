import { useNavigate } from '@tanstack/react-router';
import { Badge } from '@ui/shad-cn/components/badge.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { AdminPanel } from '../../admin/ui/AdminPanel';
import type { IShopCategory } from '../category.types';
import type { IShopChannel } from '../channel.types';
import { adminShopChannelPagePath } from '../const';
import type { ShopChannels } from '../hooks/use.shop.channels';
import { ShopChannelDrawer } from './ShopChannelDrawer';
import { ShopRow } from './ShopRow';
import { ShopSmartBar } from './ShopSmartBar';

export const ShopChannelList: React.FC<{
  admin: ShopChannels;
  channels: IShopChannel[];
  categories: IShopCategory[];
}> = ({ admin, channels, categories }) => {
  const { t } = useTranslation('shop');
  const navigate = useNavigate();
  const [edit, setEdit] = useState<{ channel: IShopChannel | null; open: boolean; key: number }>({
    channel: null,
    open: false,
    key: 0,
  });
  const open = (channel: IShopChannel | null) =>
    setEdit(previous => ({ channel, open: true, key: previous.key + 1 }));
  const entry = (id: string | null) =>
    categories.find(item => item.id === id)?.name ?? t('channels.allCategories');

  return (
    <>
      <ShopSmartBar
        info={t('channels.count', { count: channels.length })}
        action={t('channels.add')}
        onAction={() => open(null)}
      />
      <AdminPanel flush={true}>
        {channels.map(channel => (
          <ShopRow
            key={channel.id}
            title={channel.name}
            value={`${channel.slug} · ${entry(channel.rootCategoryId)}`}
            badge={
              (channel.isDefault || !channel.active) && (
                <Badge variant="secondary">
                  {t(channel.isDefault ? 'channels.default' : 'channels.inactive')}
                </Badge>
              )
            }
            onClick={() => void navigate({ to: adminShopChannelPagePath(channel.id) })}
          />
        ))}
      </AdminPanel>
      <ShopChannelDrawer
        key={edit.key}
        admin={admin}
        channel={edit.channel}
        open={edit.open}
        onOpenChange={next => setEdit(previous => ({ ...previous, open: next }))}
      />
    </>
  );
};
