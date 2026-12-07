import { useNavigate } from '@tanstack/react-router';
import { Button } from '@ui/shad-cn/components/button.tsx';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@ui/shad-cn/components/empty.tsx';
import { ListChecks } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { ADMIN_SHOP_FIELDS_ROUTE } from '../const';
import { SHOP_FIELD_LIMITS } from '../field.types';
import type { ItemForm } from '../hooks/use.item.form';
import type { IShopItemMeta } from '../hooks/use.item.meta';
import { ShopCheckList } from './ShopCheckList';
import { ShopFieldValue } from './ShopFieldValue';

/** Card "custom fields": pick sets, fill in what is not asked from the customer. */
export const ShopItemFields: React.FC<{ editor: ItemForm; meta: IShopItemMeta }> = ({
  editor,
  meta,
}) => {
  const { t } = useTranslation('shop');
  const { form, set, errorOf } = editor;
  const navigate = useNavigate();
  // No sets yet: say what to do, instead of an empty search field.
  if (meta.fieldSets.length === 0) {
    return (
      <Empty className="border-0 p-4">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <ListChecks className="size-5" />
          </EmptyMedia>
          <EmptyTitle>{t('fields.noSetsTitle')}</EmptyTitle>
          <EmptyDescription>{t('fields.noSets')}</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button variant="outline" onClick={() => void navigate({ to: ADMIN_SHOP_FIELDS_ROUTE })}>
            {t('fields.openSets')}
          </Button>
        </EmptyContent>
      </Empty>
    );
  }
  const chosen = form.fieldSetIds.flatMap(id => meta.fieldSets.filter(item => item.id === id));
  const own = chosen.flatMap(item => item.fields).filter(field => field.usage !== 'customer');
  const asked = chosen.flatMap(item => item.fields).filter(field => field.usage === 'customer');
  const full = form.fieldSetIds.length >= SHOP_FIELD_LIMITS.itemSets;
  const error = errorOf('fieldValues');

  return (
    <div className="space-y-4" data-invalid={error ? true : undefined}>
      {error && (
        <p role="alert" className="text-caption text-destructive">
          {error}
        </p>
      )}
      <ShopCheckList
        items={meta.fieldSets.map(item => ({ id: item.id, label: item.name }))}
        checked={form.fieldSetIds}
        onToggle={(id, on) => {
          if (on && full) return;
          set(
            'fieldSetIds',
            on ? [...form.fieldSetIds, id] : form.fieldSetIds.filter(entry => entry !== id)
          );
        }}
      />
      {own.map(field => (
        <ShopFieldValue
          key={field.id}
          field={field}
          value={form.fieldValues[field.id!] ?? ''}
          onChange={value => set('fieldValues', { ...form.fieldValues, [field.id!]: value })}
        />
      ))}
      {asked.length > 0 && (
        <p className="text-caption text-muted-foreground">
          {t('fields.asked', { names: asked.map(field => field.label).join(', ') })}
        </p>
      )}
    </div>
  );
};
