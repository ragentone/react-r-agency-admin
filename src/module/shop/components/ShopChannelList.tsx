import { Badge } from '@ui/shad-cn/components/badge.tsx';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { Plus } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import type { IShopCategory } from '../category.types';
import type { IShopChannel } from '../channel.types';
import type { ShopChannels } from '../hooks/use.shop.channels';
import { ShopChannelDrawer } from './ShopChannelDrawer';
import { ShopRow } from './ShopRow';

export const ShopChannelList: React.FC<{
  admin: ShopChannels;
  channels: IShopChannel[];
  categories: IShopCategory[];
}> = ({ admin, channels, categories }) => {
  const { t } = useTranslation('shop');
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
          onClick={() => open(channel)}
        />
      ))}
      <div className="p-4">
        <Button size="xl" fullWidth onClick={() => open(null)}>
          <Plus className="size-4" />
          {t('channels.add')}
        </Button>
      </div>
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
