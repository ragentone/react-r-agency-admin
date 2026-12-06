import { Button } from '@ui/shad-cn/components/button.tsx';
import { Switch } from '@ui/shad-cn/components/switch.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { AdminPanel } from '../../admin/ui/AdminPanel';
import { SHOP_SETTING_LIMITS } from '../const';
import type { ShopAdmin } from '../hooks/use.shop.admin';
import type { IShopSettings, ShopSettingField } from '../types';
import { ShopField } from './ShopField';

const SECTIONS: { id: string; fields: ShopSettingField[] }[] = [
  { id: 'shop', fields: ['shopName', 'companyName', 'ownerName', 'street', 'zip', 'city'] },
  { id: 'contact', fields: ['email', 'phone'] },
  { id: 'tax', fields: ['taxNumber', 'vatId', 'taxNote'] },
  { id: 'stock', fields: [] },
  { id: 'cart', fields: [] },
  { id: 'bank', fields: ['bankHolder', 'iban', 'bic'] },
];
const TYPES: Partial<Record<ShopSettingField, string>> = { email: 'email', phone: 'tel' };

export const ShopSettingsTab: React.FC<{ admin: ShopAdmin; settings: IShopSettings }> = ({
  admin,
  settings,
}) => {
  const { t } = useTranslation('shop');
  const [form, setForm] = useState(settings);
  const [error, setError] = useState<{ field?: string | null; key: string } | null>(null);
  const dirty = JSON.stringify(form) !== JSON.stringify(settings);

  const set = (patch: Partial<IShopSettings>) => {
    setForm(previous => ({ ...previous, ...patch }));
    setError(null);
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!dirty || admin.saving) return;
    const result = await admin.saveSettings(form);
    if (result.ok && result.data) {
      // The runtime normalises (IBAN without spaces …).
      setForm(result.data);
      toast.success(t('toast.saved'));
      return;
    }
    const key = result.error ?? 'error.unknown';
    setError({ field: result.field, key });
    toast.error(t(key));
  };

  return (
    <form onSubmit={event => void submit(event)} noValidate>
      <div className="space-y-4 md:space-y-6">
        {SECTIONS.map(section => (
          <AdminPanel key={section.id} title={t(`section.${section.id}`)}>
            <div className="space-y-4">
              {section.id === 'tax' && (
                <label className="flex min-h-14 cursor-pointer items-center gap-4">
                  <span className="min-w-0 flex-1">
                    <span className="block text-body font-bold">{t('vatMode.label')}</span>
                    <span className="block text-caption text-muted-foreground">
                      {t(`vatMode.${form.taxMode}`)}
                    </span>
                  </span>
                  <Switch
                    checked={form.taxMode === 'vat'}
                    onCheckedChange={on => set({ taxMode: on ? 'vat' : 'small_business' })}
                  />
                </label>
              )}
              {section.id === 'stock' && (
                <label className="flex min-h-14 cursor-pointer items-center gap-4">
                  <span className="min-w-0 flex-1">
                    <span className="block text-body font-bold">{t('stock.releaseLabel')}</span>
                    <span className="block text-caption text-muted-foreground">
                      {t('stock.releaseHint')}
                    </span>
                  </span>
                  <Switch
                    checked={form.releaseStockOnCancel}
                    onCheckedChange={on => set({ releaseStockOnCancel: on })}
                  />
                </label>
              )}
              {section.id === 'cart' && (
                <label className="flex min-h-14 cursor-pointer items-center gap-4">
                  <span className="min-w-0 flex-1">
                    <span className="block text-body font-bold">{t('cartDrawer.openLabel')}</span>
                    <span className="block text-caption text-muted-foreground">
                      {t('cartDrawer.openHint')}
                    </span>
                  </span>
                  <Switch
                    checked={form.openCartAfterAdd}
                    onCheckedChange={on => set({ openCartAfterAdd: on })}
                  />
                </label>
              )}
              {section.fields.map(field => (
                <ShopField
                  key={field}
                  id={`shop-${field}`}
                  label={t(`field.${field}`)}
                  type={TYPES[field] ?? 'text'}
                  value={form[field]}
                  // Room for the spaces of a pasted IBAN; the runtime removes them.
                  maxLength={field === 'iban' ? 60 : SHOP_SETTING_LIMITS[field]}
                  error={error?.field === field ? t(error.key) : null}
                  onChange={value => set({ [field]: value })}
                />
              ))}
            </div>
          </AdminPanel>
        ))}
      </div>
      <div className="sticky bottom-0 mt-4 rounded-xl border border-border/50 bg-card p-4">
        <Button type="submit" size="xl" fullWidth disabled={!dirty} isLoading={admin.saving}>
          {t('save')}
        </Button>
      </div>
    </form>
  );
};
