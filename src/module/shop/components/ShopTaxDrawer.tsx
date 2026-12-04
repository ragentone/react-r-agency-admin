import { ConfirmPopoverButton } from '@ui/components/ConfirmPopoverButton.tsx';
import { AppFormDrawer } from '@ui/patterns/drawer';
import { Switch } from '@ui/shad-cn/components/switch.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { SHOP_TAX_NAME_MAX } from '../const';
import type { ShopAdmin } from '../hooks/use.shop.admin';
import type { IShopTaxRate } from '../types';
import { ShopField } from './ShopField';

/** Create (`rate` = null) or change a tax rate. Remount (`key`) for a fresh form. */
export const ShopTaxDrawer: React.FC<{
  admin: ShopAdmin;
  rate: IShopTaxRate | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}> = ({ admin, rate, open, onOpenChange }) => {
  const { t } = useTranslation('shop');
  const [name, setName] = useState(rate?.name ?? '');
  const [percent, setPercent] = useState(rate ? String(rate.rate / 100).replace('.', ',') : '');
  const [isDefault, setDefault] = useState(rate?.isDefault ?? false);
  // "19" or "7,5" → hundredths of a percent.
  const value = Math.round(Number(percent.trim().replace(',', '.')) * 100);
  const valid = /^\d{1,3}([.,]\d{1,2})?$/.test(percent.trim()) && value <= 10000;

  const finish = (result: { ok: boolean; error?: string }, message: string) => {
    if (!result.ok) {
      toast.error(t(result.error ?? 'error.unknown'));
      return;
    }
    toast.success(t(message));
    onOpenChange(false);
  };

  const remove = rate && !rate.isDefault && (
    <ConfirmPopoverButton
      type="button"
      variant="outline"
      size="xl"
      side="top"
      confirmVariant="destructive"
      title={t('taxes.deleteTitle')}
      confirmLabel={t('delete')}
      onConfirm={async () => finish(await admin.deleteTax(rate.id), 'toast.deleted')}
    >
      {t('delete')}
    </ConfirmPopoverButton>
  );

  return (
    <AppFormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={t(rate ? 'taxes.edit' : 'taxes.add')}
      size="auto"
      busy={admin.saving}
      submitLabel={t('save')}
      submitDisabled={!name.trim() || !valid}
      secondaryAction={remove || undefined}
      onSubmit={() =>
        void admin
          .saveTax(rate?.id ?? null, { name, rate: value, isDefault })
          .then(result => finish(result, 'toast.saved'))
      }
    >
      <div className="space-y-4 p-4">
        <ShopField
          id="shop-tax-name"
          label={t('taxes.name')}
          value={name}
          maxLength={SHOP_TAX_NAME_MAX}
          onChange={setName}
        />
        <ShopField
          id="shop-tax-rate"
          label={t('taxes.rate')}
          inputMode="decimal"
          value={percent}
          error={percent && !valid ? t('error.rate_invalid') : null}
          onChange={setPercent}
        />
        <label className="flex min-h-14 cursor-pointer items-center justify-between gap-4">
          <span className="text-body font-bold">{t('taxes.makeDefault')}</span>
          <Switch checked={isDefault} disabled={rate?.isDefault} onCheckedChange={setDefault} />
        </label>
      </div>
    </AppFormDrawer>
  );
};
