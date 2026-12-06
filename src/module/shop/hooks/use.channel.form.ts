import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import type { IShopChannel, IShopChannelValues } from '../channel.types';
import type { IShopResult } from '../types';
import type { ShopChannels } from './use.shop.channels';

/** Form of the channel drawer; the drawer is remounted for every channel. */
export const useChannelForm = (
  admin: ShopChannels,
  channel: IShopChannel | null,
  close: () => void
) => {
  const { t } = useTranslation('shop');
  const [values, setValues] = useState<IShopChannelValues>({
    name: channel?.name ?? '',
    slug: channel?.slug ?? '',
    rootCategoryId: channel?.rootCategoryId ?? null,
    active: channel?.active ?? true,
    audience: channel?.audience ?? 'b2c',
    defaultPaymentId: channel?.defaultPaymentId ?? null,
    defaultShippingId: channel?.defaultShippingId ?? null,
    defaultCountry: channel?.defaultCountry ?? 'DE',
    defaultLanguage: channel?.defaultLanguage ?? 'de',
    defaultCurrency: channel?.defaultCurrency ?? 'EUR',
    paymentIds: channel?.paymentIds ?? [],
    shippingIds: channel?.shippingIds ?? [],
    countries: channel?.countries ?? [],
    languages: channel?.languages ?? [],
    currencies: channel?.currencies ?? [],
  });
  const [invalid, setInvalid] = useState<{ field: string; error: string } | null>(null);

  const set = <K extends keyof IShopChannelValues>(key: K, value: IShopChannelValues[K]) => {
    setValues(previous => ({ ...previous, [key]: value }));
    setInvalid(previous => (previous?.field === key ? null : previous));
  };

  const finish = (result: IShopResult<unknown>, message: string) => {
    if (!result.ok) {
      const error = result.error ?? 'error.unknown';
      setInvalid(result.field ? { field: result.field, error } : null);
      toast.error(t(error));
      return;
    }
    toast.success(t(message));
    close();
  };

  return {
    values,
    set,
    errorOf: (field: string) => (invalid?.field === field ? t(invalid.error) : null),
    submit: async () => finish(await admin.save(channel?.id ?? null, values), 'toast.saved'),
    remove: async () => {
      if (channel) finish(await admin.remove(channel.id), 'toast.deleted');
    },
  };
};

export type ChannelForm = ReturnType<typeof useChannelForm>;
