import { Button } from '@ui/shad-cn/components/button.tsx';
import { Plus, Trash2 } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { type IShopBlockEntry, SHOP_BLOCK_LIMITS } from '../block.types';
import type { BlockForm } from '../hooks/use.block.form';
import { ShopField } from './ShopField';
import { ShopTextarea } from './ShopTextarea';

/** Steps of "how it works" or questions and answers. */
export const ShopBlockEntries: React.FC<{ form: BlockForm }> = ({ form }) => {
  const { t } = useTranslation('shop');
  const { entries, type } = form.values;
  const kind = type === 'faq' ? 'faq' : 'steps';
  const change = (index: number, patch: Partial<IShopBlockEntry>) =>
    form.set(
      'entries',
      entries.map((entry, i) => (i === index ? { ...entry, ...patch } : entry))
    );

  return (
    <div className="space-y-4">
      {entries.map((entry, index) => (
        <fieldset key={index} className="space-y-2 rounded-xl border border-border/50 p-3">
          <div className="flex items-end gap-2">
            <div className="min-w-0 flex-1">
              <ShopField
                id={`shop-entry-${index}`}
                label={t(`home.${kind}.title`, { number: index + 1 })}
                value={entry.title}
                maxLength={SHOP_BLOCK_LIMITS.title}
                onChange={title => change(index, { title })}
              />
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon-xl"
              aria-label={t('delete')}
              onClick={() =>
                form.set(
                  'entries',
                  entries.filter((_, i) => i !== index)
                )
              }
            >
              <Trash2 className="size-4" />
            </Button>
          </div>
          <ShopTextarea
            id={`shop-entry-text-${index}`}
            label={t(`home.${kind}.text`)}
            value={entry.text}
            maxLength={SHOP_BLOCK_LIMITS.text}
            onChange={text => change(index, { text })}
          />
        </fieldset>
      ))}
      <Button
        type="button"
        variant="outline"
        size="xl"
        fullWidth
        disabled={entries.length >= SHOP_BLOCK_LIMITS.entries}
        onClick={() => form.set('entries', [...entries, { title: '', text: '' }])}
      >
        <Plus className="size-4" />
        {t(`home.${kind}.add`)}
      </Button>
    </div>
  );
};
