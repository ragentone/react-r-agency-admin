import { AdminPanel } from '@ui/admin-kit';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { Plus, X } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { TextBlockPicker } from '../../text-blocks/components/TextBlockPicker';
import { useTextBlocks } from '../../text-blocks/use.text.blocks';
import type { VariantGroupForm } from '../hooks/use.variant.group.form';
import { SHOP_VARIANT_LIMITS } from '../variant.types';
import { ShopColorField } from './ShopColorField';
import { ShopField } from './ShopField';

/** Name of the group and its options (label and optional colour). */
export const ShopVariantGroupForm: React.FC<{ form: VariantGroupForm }> = ({ form }) => {
  const { t } = useTranslation('shop');
  const textBlocks = useTextBlocks();
  return (
    <div className="space-y-4 p-3 sm:p-4">
      <AdminPanel title={t('items.cards.basic')}>
        <ShopField
          id="shop-variant-name"
          label={t('variants.name')}
          value={form.name}
          maxLength={SHOP_VARIANT_LIMITS.name}
          error={form.error}
          onChange={form.setName}
          action={
            <TextBlockPicker
              blocks={textBlocks.blocks}
              onPick={token => form.setName(form.name + token)}
            />
          }
        />
      </AdminPanel>
      <AdminPanel title={t('variants.options')}>
        <div className="space-y-4">
          {form.options.map((option, index) => (
            <div key={option.key} className="flex items-end gap-2">
              <div className="grid min-w-0 flex-1 gap-3 sm:grid-cols-2">
                <ShopField
                  id={`shop-variant-label-${option.key}`}
                  label={t('variants.label')}
                  value={option.label}
                  maxLength={SHOP_VARIANT_LIMITS.name}
                  onChange={label => form.changeOption(option.key, { label })}
                  action={
                    <TextBlockPicker
                      blocks={textBlocks.blocks}
                      onPick={token =>
                        form.changeOption(option.key, { label: option.label + token })
                      }
                    />
                  }
                />
                <ShopColorField
                  id={`shop-variant-color-${option.key}`}
                  label={t('variants.color')}
                  value={option.color}
                  onChange={color => form.changeOption(option.key, { color })}
                />
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon-xl"
                aria-label={t('variants.removeOption', { number: index + 1 })}
                disabled={form.options.length === 1}
                onClick={() => form.removeOption(option.key)}
              >
                <X className="size-4" />
              </Button>
            </div>
          ))}
          {form.canAddOption && (
            <Button type="button" variant="outline" size="xl" fullWidth onClick={form.addOption}>
              <Plus className="size-4" />
              {t('variants.addOption')}
            </Button>
          )}
        </div>
      </AdminPanel>
    </div>
  );
};
