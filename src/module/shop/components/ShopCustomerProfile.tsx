import { Badge } from '@ui/shad-cn/components/badge.tsx';
import { Input } from '@ui/shad-cn/components/input.tsx';
import { Label } from '@ui/shad-cn/components/label.tsx';
import { useTranslation } from 'react-i18next';

import type { IShopCustomerDetail } from '../customer.types';
import { ShopCustomerContact } from './ShopCustomerContact';

export interface IShopCustomerDraft {
  name: string;
  phone: string;
}

/** Name and phone are edited in place (saved with the drawer button), the e-mail stays fixed. */
export const ShopCustomerProfile = ({
  detail,
  values,
  onChange,
}: {
  detail: IShopCustomerDetail;
  values: IShopCustomerDraft;
  onChange: (values: IShopCustomerDraft) => void;
}) => {
  const { t, i18n } = useTranslation('shop');
  const nameMissing = !values.name.trim();

  return (
    <div className="flex flex-col gap-6 text-body">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="shop-customer-name">{t('customers.fields.name')}</Label>
          <Input
            id="shop-customer-name"
            value={values.name}
            maxLength={80}
            autoComplete="off"
            aria-invalid={nameMissing}
            onChange={event => onChange({ ...values, name: event.target.value })}
            className="h-10 rounded-md border-border/50"
          />
          {nameMissing && (
            <p className="text-xs text-destructive">{t('customers.fields.nameRequired')}</p>
          )}
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="shop-customer-phone">{t('customers.fields.phone')}</Label>
          <Input
            id="shop-customer-phone"
            type="tel"
            inputMode="tel"
            value={values.phone}
            maxLength={40}
            autoComplete="off"
            onChange={event => onChange({ ...values, phone: event.target.value })}
            className="h-10 rounded-md border-border/50"
          />
        </div>
      </div>

      <dl className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-2 rounded-lg border border-border/50 p-3">
        <dt className="text-muted-foreground">{t('customers.fields.email')}</dt>
        <dd className="min-w-0">
          <ShopCustomerContact value={detail.email} kind="email" />
        </dd>
        <dt className="text-muted-foreground">{t('customers.fields.phone')}</dt>
        <dd className="min-w-0">
          <ShopCustomerContact value={detail.phone} kind="phone" />
        </dd>
        <dt className="text-muted-foreground">{t('customers.fields.account')}</dt>
        <dd>
          <Badge variant={detail.account ? 'default' : 'outline'} className="border-border/50">
            {t(detail.account ? 'customers.account' : 'customers.guest')}
          </Badge>
        </dd>
        <dt className="text-muted-foreground">{t('customers.columns.last')}</dt>
        <dd className="tabular-nums">
          {detail.lastRequestAt
            ? new Date(detail.lastRequestAt).toLocaleDateString(i18n.language)
            : '–'}
        </dd>
      </dl>
      <p className="text-xs text-muted-foreground">{t('customers.fields.emailFixed')}</p>
    </div>
  );
};
