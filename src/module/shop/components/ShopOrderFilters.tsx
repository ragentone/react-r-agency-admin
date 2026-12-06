import { AppDrawer } from '@ui/patterns/drawer';
import { Badge } from '@ui/shad-cn/components/badge.tsx';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { ListFilter } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { ShopSelect } from './ShopSelect';

export interface IShopFilterField {
  key: string;
  label: string;
  options: { value: string; label: string }[];
}

/** Filter button that opens a drawer from the right: one select per field, "Alle" keeps everything. Each choice applies at once. */
export const ShopOrderFilters: React.FC<{
  fields: IShopFilterField[];
  values: Record<string, string>;
  onChange: (key: string, value: string) => void;
}> = ({ fields, values, onChange }) => {
  const { t } = useTranslation('shop');
  const [open, setOpen] = useState(false);
  const active = fields.filter(field => values[field.key] && values[field.key] !== 'all').length;

  return (
    <>
      <Button
        type="button"
        variant="outline"
        className="w-fit gap-2 border-border/50"
        onClick={() => setOpen(true)}
      >
        <ListFilter className="size-4" />
        {t('orders.filter.title')}
        {active > 0 && (
          <Badge variant="secondary" className="tabular-nums">
            {active}
          </Badge>
        )}
      </Button>
      <AppDrawer
        open={open}
        onOpenChange={setOpen}
        direction="right"
        title={t('orders.filter.title')}
        footer={
          <Button
            type="button"
            variant="outline"
            size="xl"
            className="w-full"
            disabled={active === 0}
            onClick={() => fields.forEach(field => onChange(field.key, 'all'))}
          >
            {t('orders.filter.reset')}
          </Button>
        }
      >
        <div className="flex flex-col gap-4 p-4">
          {fields.map(field => (
            <ShopSelect
              key={field.key}
              id={`shop-order-filter-${field.key}`}
              label={field.label}
              value={values[field.key] ?? 'all'}
              options={[{ value: 'all', label: t('orders.filter.all') }, ...field.options]}
              onChange={value => onChange(field.key, value)}
            />
          ))}
        </div>
      </AppDrawer>
    </>
  );
};
