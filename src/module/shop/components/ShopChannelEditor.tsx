import { cn } from '@ui/lib/utils';
import { Button } from '@ui/shad-cn/components/button.tsx';
import React, { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { AdminPanel } from '../../admin/ui/AdminPanel';
import type { IShopCategory } from '../category.types';
import {
  countryOptions,
  currencyOptions,
  type IShopOption,
  languageOptions,
} from '../channel.options';
import type { IShopChannel } from '../channel.types';
import type { IShopPayment, IShopShipping } from '../checkout.types';
import { useChannelPage } from '../hooks/use.channel.page';
import { type ShopChannels, useShopChannels } from '../hooks/use.shop.channels';
import { useShopCheckout } from '../hooks/use.shop.checkout';
import { ShopChannelAssign } from './ShopChannelAssign';
import { ShopChannelFields } from './ShopChannelFields';
import { ShopLoadState } from './ShopLoadState';

const SECTIONS = [
  'general',
  'payments',
  'shipping',
  'countries',
  'languages',
  'currencies',
] as const;
type Section = (typeof SECTIONS)[number];

/** One sales channel as a page: sections on the left (phones: a row on top), one save for all. */
export const ShopChannelEditor: React.FC<{ channelId: string }> = ({ channelId }) => {
  const admin = useShopChannels();
  const checkout = useShopCheckout();
  const channel = admin.data?.channels.find(item => item.id === channelId) ?? null;

  if (!admin.data || !checkout.setup) {
    return (
      <AdminPanel flush={true}>
        <ShopLoadState
          error={admin.error ?? checkout.error}
          onRetry={() => {
            admin.retry();
            checkout.reload();
          }}
        />
      </AdminPanel>
    );
  }
  if (!channel) {
    return (
      <AdminPanel flush={true}>
        <ShopLoadState error="shop_not_found" onRetry={admin.retry} />
      </AdminPanel>
    );
  }
  return (
    <ShopChannelForm
      key={channel.id}
      admin={admin}
      channel={channel}
      categories={admin.data.categories}
      payments={checkout.setup.payments}
      shippings={checkout.setup.shippings}
    />
  );
};

const ShopChannelForm: React.FC<{
  admin: ShopChannels;
  channel: IShopChannel;
  categories: IShopCategory[];
  payments: IShopPayment[];
  shippings: IShopShipping[];
}> = ({ admin, channel, categories, payments, shippings }) => {
  const { t, i18n } = useTranslation('shop');
  const lang = i18n.language;
  const [section, setSection] = useState<Section>('general');
  const form = useChannelPage(admin, channel);
  const { values, set, setList } = form;

  const countries = useMemo(() => countryOptions(lang), [lang]);
  const languages = useMemo(() => languageOptions(lang), [lang]);
  const currencies = useMemo(() => currencyOptions(lang), [lang]);
  const paymentOptions: IShopOption[] = payments.map(row => ({ value: row.id, label: row.name }));
  const shippingOptions: IShopOption[] = shippings.map(row => ({ value: row.id, label: row.name }));

  /** A standard choice is always offered: picking one adds it to the list. */
  const pickStandard = (
    key: 'defaultPaymentId' | 'defaultShippingId',
    listKey: 'paymentIds' | 'shippingIds',
    id: string | null
  ) => {
    set(key, id);
    if (id && !values[listKey].includes(id)) setList(listKey, [...values[listKey], id]);
  };

  const pickRequired = (
    key: 'defaultCountry' | 'defaultLanguage' | 'defaultCurrency',
    listKey: 'countries' | 'languages' | 'currencies',
    code: string
  ) => {
    set(key, code);
    if (!values[listKey].includes(code)) setList(listKey, [...values[listKey], code]);
  };

  return (
    <div className="grid gap-4 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-6">
      <nav
        aria-label={t('channels.sections')}
        className="flex gap-1 overflow-x-auto md:flex-col md:overflow-visible"
      >
        {SECTIONS.map(id => (
          <button
            key={id}
            type="button"
            aria-current={section === id ? 'page' : undefined}
            onClick={() => setSection(id)}
            className={cn(
              'min-h-11 shrink-0 rounded-lg px-3 text-left text-body transition-colors',
              section === id ? 'bg-accent font-bold' : 'text-muted-foreground hover:bg-accent/50'
            )}
          >
            {t(`channels.section.${id}`)}
          </button>
        ))}
      </nav>
      <AdminPanel flush={true}>
        {section === 'general' && (
          <ShopChannelFields form={form} categories={categories} isDefault={channel.isDefault} />
        )}
        {section === 'payments' && (
          <ShopChannelAssign
            id="shop-channel-payments"
            label={t('channels.section.payments')}
            hint={payments.length ? t('channels.paymentsHint') : t('channels.noPayments')}
            options={paymentOptions}
            selected={values.paymentIds}
            onChange={list => setList('paymentIds', list)}
            standard={{
              label: t('channels.defaultPayment'),
              value: values.defaultPaymentId,
              noneLabel: t('channels.noDefault'),
              onChange: id => pickStandard('defaultPaymentId', 'paymentIds', id),
            }}
          />
        )}
        {section === 'shipping' && (
          <ShopChannelAssign
            id="shop-channel-shipping"
            label={t('channels.section.shipping')}
            hint={shippings.length ? t('channels.shippingHint') : t('channels.noShipping')}
            options={shippingOptions}
            selected={values.shippingIds}
            onChange={list => setList('shippingIds', list)}
            standard={{
              label: t('channels.defaultShipping'),
              value: values.defaultShippingId,
              noneLabel: t('channels.noDefault'),
              onChange: id => pickStandard('defaultShippingId', 'shippingIds', id),
            }}
          />
        )}
        {section === 'countries' && (
          <ShopChannelAssign
            id="shop-channel-countries"
            label={t('channels.section.countries')}
            hint={t('channels.countriesHint')}
            options={countries}
            selected={values.countries}
            onChange={list => setList('countries', list)}
            standard={{
              label: t('channels.defaultCountry'),
              value: values.defaultCountry,
              onChange: code => code && pickRequired('defaultCountry', 'countries', code),
            }}
          />
        )}
        {section === 'languages' && (
          <ShopChannelAssign
            id="shop-channel-languages"
            label={t('channels.section.languages')}
            hint={t('channels.languagesHint')}
            options={languages}
            selected={values.languages}
            onChange={list => setList('languages', list)}
            standard={{
              label: t('channels.defaultLanguage'),
              value: values.defaultLanguage,
              onChange: code => code && pickRequired('defaultLanguage', 'languages', code),
            }}
          />
        )}
        {section === 'currencies' && (
          <ShopChannelAssign
            id="shop-channel-currencies"
            label={t('channels.section.currencies')}
            hint={t('channels.currenciesHint')}
            options={currencies}
            selected={values.currencies}
            onChange={list => setList('currencies', list)}
            standard={{
              label: t('channels.defaultCurrency'),
              value: values.defaultCurrency,
              onChange: code => code && pickRequired('defaultCurrency', 'currencies', code),
            }}
          />
        )}
        <div className="flex justify-end border-t border-border/50 p-4">
          <Button
            type="button"
            size="lg"
            disabled={form.busy || !values.name.trim()}
            onClick={() => void form.submit()}
          >
            {t('save')}
          </Button>
        </div>
      </AdminPanel>
    </div>
  );
};
