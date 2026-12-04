import React from 'react';
import { useTranslation } from 'react-i18next';

import { AdminPanel } from '../../admin/ui/AdminPanel';
import type { ReferenceForm } from '../hooks/use.reference.form';
import { SHOP_REFERENCE_LIMITS } from '../reference.types';
import { ShopImageField } from './ShopImageField';

/** Project pictures and the optional before/after pair. */
export const ShopReferenceMedia: React.FC<{ form: ReferenceForm }> = ({ form }) => {
  const { t } = useTranslation('shop');
  const { values, set, uploads } = form;
  return (
    <>
      <AdminPanel title={t('items.cards.media')}>
        <div className="space-y-3">
          <ShopImageField
            images={values.images}
            max={SHOP_REFERENCE_LIMITS.images}
            upload={uploads.images}
            onChange={images => set('images', images)}
          />
        </div>
      </AdminPanel>
      <AdminPanel title={t('references.compare')}>
        <div className="space-y-4">
          <p className="text-caption text-muted-foreground">{t('references.compareHint')}</p>
          {(['before', 'after'] as const).map(side => (
            <section key={side} className="space-y-2">
              <h3 className="text-body font-bold">{t(`references.${side}`)}</h3>
              <ShopImageField
                images={values[side]}
                max={1}
                upload={uploads[side]}
                onChange={images => set(side, images)}
              />
            </section>
          ))}
        </div>
      </AdminPanel>
    </>
  );
};
