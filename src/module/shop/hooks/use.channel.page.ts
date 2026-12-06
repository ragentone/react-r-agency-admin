import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import type { IShopChannel, IShopChannelValues } from '../channel.types';
import type { ShopChannels } from './use.shop.channels';

type ListKey = 'paymentIds' | 'shippingIds' | 'countries' | 'languages' | 'currencies';

/** Form of one channel page: general fields, standard values and the offered lists, saved together. */
export const useChannelPage = (admin: ShopChannels, channel: IShopChannel) => {
  const { t } = useTranslation('shop');
  const [values, setValues] = useState<IShopChannelValues>(() => ({
    name: channel.name,
    slug: channel.slug,
    rootCategoryId: channel.rootCategoryId,
    active: channel.active,
    audience: channel.audience,
    defaultPaymentId: channel.defaultPaymentId,
    defaultShippingId: channel.defaultShippingId,
    defaultCountry: channel.defaultCountry,
    defaultLanguage: channel.defaultLanguage,
    defaultCurrency: channel.defaultCurrency,
    paymentIds: channel.paymentIds,
    shippingIds: channel.shippingIds,
    countries: channel.countries,
    languages: channel.languages,
    currencies: channel.currencies,
  }));
  const [invalid, setInvalid] = useState<{ field: string; error: string } | null>(null);

  const set = <K extends keyof IShopChannelValues>(key: K, value: IShopChannelValues[K]) => {
    setValues(previous => ({ ...previous, [key]: value }));
    setInvalid(previous => (previous?.field === key ? null : previous));
  };

  const setList = (key: ListKey, list: string[]) =>
    setValues(previous => ({ ...previous, [key]: list }));

  const submit = async () => {
    const result = await admin.save(channel.id, values);
    if (!result.ok) {
      const error = result.error ?? 'error.unknown';
      setInvalid(result.field ? { field: result.field, error } : null);
      toast.error(t(error));
      return;
    }
    toast.success(t('toast.saved'));
  };

  return {
    values,
    set,
    setList,
    errorOf: (field: string) => (invalid?.field === field ? t(invalid.error) : null),
    submit,
    busy: admin.saving,
  };
};
