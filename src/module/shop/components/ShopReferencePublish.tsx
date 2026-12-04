import React from 'react';
import { useTranslation } from 'react-i18next';

import { AdminPanel } from '../../admin/ui/AdminPanel';
import type { ReferenceForm } from '../hooks/use.reference.form';
import { SHOP_REFERENCE_LIMITS } from '../reference.types';
import { ShopField } from './ShopField';
import { ShopItemPicker } from './ShopItemPicker';
import { ShopSwitchRow } from './ShopSwitchRow';

/** Matching articles, permission, visibility and address. */
export const ShopReferencePublish: React.FC<{ form: ReferenceForm }> = ({ form }) => {
  const { t } = useTranslation('shop');
  const { values, set } = form;
  return (
    <>
      <AdminPanel title={t('references.items')}>
        <ShopItemPicker
          chosen={values.items}
          max={SHOP_REFERENCE_LIMITS.items}
          onChange={items => set('items', items)}
        />
      </AdminPanel>
      <AdminPanel title={t('references.publish')}>
        <div className="space-y-3">
          <ShopSwitchRow
            label={t('references.consent')}
            hint={t('references.consentHint')}
            error={form.errorOf('consent')}
            checked={values.consent}
            onChange={consent => {
              set('consent', consent);
              if (!consent) set('active', false);
            }}
          />
          <ShopSwitchRow
            label={t('categories.active')}
            hint={t('categories.activeHint')}
            checked={values.active}
            disabled={!values.consent}
            onChange={active => set('active', active)}
          />
          <ShopSwitchRow
            label={t('references.featured')}
            checked={values.featured}
            onChange={featured => set('featured', featured)}
          />
          <ShopField
            id="shop-reference-slug"
            label={t('categories.slug')}
            hint={t('categories.slugHint')}
            value={values.slug}
            maxLength={SHOP_REFERENCE_LIMITS.slug}
            autoCapitalize="none"
            autoCorrect="off"
            error={form.errorOf('slug')}
            onChange={value => set('slug', value.toLowerCase().replace(/\s+/g, '-'))}
          />
        </div>
      </AdminPanel>
    </>
  );
};
