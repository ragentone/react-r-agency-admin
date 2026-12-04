import { ConfirmPopoverButton } from '@ui/components/ConfirmPopoverButton.tsx';
import { AppFormDrawer } from '@ui/patterns/drawer';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { IShopChannel } from '../channel.types';
import { useChannelForm } from '../hooks/use.channel.form';
import type { ShopChannels } from '../hooks/use.shop.channels';
import { ShopChannelFields } from './ShopChannelFields';

/** Create (`channel` = null) or change a channel. Remount (`key`) for a fresh form. */
export const ShopChannelDrawer: React.FC<{
  admin: ShopChannels;
  channel: IShopChannel | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}> = ({ admin, channel, open, onOpenChange }) => {
  const { t } = useTranslation('shop');
  const form = useChannelForm(admin, channel, () => onOpenChange(false));

  const remove = channel && !channel.isDefault && (
    <ConfirmPopoverButton
      type="button"
      variant="outline"
      size="xl"
      side="top"
      confirmVariant="destructive"
      title={t('channels.deleteTitle')}
      confirmLabel={t('delete')}
      onConfirm={form.remove}
    >
      {t('delete')}
    </ConfirmPopoverButton>
  );

  return (
    <AppFormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={t(channel ? 'channels.edit' : 'channels.add')}
      size="auto"
      busy={admin.saving}
      submitLabel={t('save')}
      submitDisabled={!form.values.name.trim()}
      secondaryAction={remove || undefined}
      onSubmit={() => void form.submit()}
    >
      <ShopChannelFields
        form={form}
        categories={admin.data?.categories ?? []}
        isDefault={channel?.isDefault ?? false}
      />
    </AppFormDrawer>
  );
};
