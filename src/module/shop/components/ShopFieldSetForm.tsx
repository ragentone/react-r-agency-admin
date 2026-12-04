import { Button } from '@ui/shad-cn/components/button.tsx';
import { Plus } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { AdminPanel } from '../../admin/ui/AdminPanel';
import { newField } from '../field.form';
import { SHOP_FIELD_LIMITS } from '../field.types';
import type { FieldSetForm } from '../hooks/use.field.set.form';
import { ShopField } from './ShopField';
import { ShopFieldEditor } from './ShopFieldEditor';

export const ShopFieldSetForm: React.FC<{ form: FieldSetForm }> = ({ form }) => {
  const { t } = useTranslation('shop');
  const { name, fields } = form.values;

  return (
    <div className="space-y-4 p-3 sm:p-4">
      <AdminPanel title={t('items.cards.basic')}>
        <ShopField
          id="shop-set-name"
          label={t('fields.setName')}
          value={name}
          maxLength={SHOP_FIELD_LIMITS.name}
          error={form.error}
          onChange={form.rename}
        />
      </AdminPanel>
      {fields.map((field, index) => (
        <AdminPanel key={field.key} title={field.label || t('fields.untitled')}>
          <ShopFieldEditor
            field={field}
            first={index === 0}
            last={index === fields.length - 1}
            onChange={change => form.change(field.key, change)}
            onMove={step => form.move(index, step)}
            onRemove={() => form.setFields(fields.filter(item => item.key !== field.key))}
          />
        </AdminPanel>
      ))}
      {fields.length < SHOP_FIELD_LIMITS.fields && (
        <Button
          type="button"
          variant="outline"
          size="xl"
          fullWidth
          onClick={() => form.setFields([...fields, newField()])}
        >
          <Plus className="size-4" />
          {t('fields.addField')}
        </Button>
      )}
    </div>
  );
};
