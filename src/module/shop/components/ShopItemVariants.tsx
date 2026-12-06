import { Button } from '@ui/shad-cn/components/button.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useItemVariants } from '../hooks/use.item.variants';
import { useShopVariants } from '../hooks/use.shop.variants';
import { SHOP_VARIANT_LIMITS } from '../variant.types';
import { ShopItemVariantRow } from './ShopItemVariantRow';
import { ShopLoadState } from './ShopLoadState';

/** Chosen options of an article, the generated combinations and their price, stock and state. */
export const ShopItemVariants: React.FC<{ itemId: string }> = ({ itemId }) => {
  const { t } = useTranslation('shop');
  const groups = useShopVariants();
  const item = useItemVariants(itemId);
  const [picked, setPicked] = useState<string[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!groups.groups || !item.data) {
    const failure = item.error ?? groups.error;
    return (
      <ShopLoadState
        error={failure}
        onRetry={() => {
          item.retry();
          groups.retry();
        }}
      />
    );
  }

  const selected = picked ?? item.data.optionIds;
  const labels = new Map(
    groups.groups.flatMap(group => group.options.map(option => [option.id, option.label] as const))
  );
  // One count per group with a choice; the combinations are their product.
  const perGroup = groups.groups
    .map(group => group.options.filter(option => selected.includes(option.id)).length)
    .filter(count => count > 0);
  const combinations = perGroup.reduce(
    (product, count) => product * count,
    perGroup.length ? 1 : 0
  );
  const tooMany =
    perGroup.length > SHOP_VARIANT_LIMITS.groupsPerItem ||
    combinations > SHOP_VARIANT_LIMITS.combinations;

  const toggle = (optionId: string) =>
    setPicked(previous => {
      const current = previous ?? item.data?.optionIds ?? [];
      return current.includes(optionId)
        ? current.filter(id => id !== optionId)
        : [...current, optionId];
    });

  const generate = async () => {
    const result = await item.generate(selected);
    if (result.ok) {
      setPicked(null);
      setError(null);
    } else {
      setError(t(result.error ?? 'error.unknown'));
    }
  };

  const labelOf = (key: string) =>
    key
      .split('|')
      .map(id => labels.get(id) ?? '')
      .filter(Boolean)
      .join(' / ');

  if (groups.groups.length === 0) {
    return <p className="text-caption text-muted-foreground">{t('variants.itemEmpty')}</p>;
  }

  return (
    <div className="space-y-4">
      <p className="text-caption text-muted-foreground">{t('variants.itemHint')}</p>
      {groups.groups.map(group => (
        <div key={group.id} className="space-y-2">
          <div className="text-body font-bold">{group.name}</div>
          <div className="flex flex-wrap gap-2">
            {group.options.map(option => {
              const on = selected.includes(option.id);
              return (
                <Button
                  key={option.id}
                  type="button"
                  size="xl"
                  variant={on ? 'default' : 'outline'}
                  aria-pressed={on}
                  className="rounded-full border-border/50"
                  onClick={() => toggle(option.id)}
                >
                  {option.color && (
                    <span
                      className="size-3 rounded-full border border-border/50"
                      style={{ backgroundColor: option.color }}
                    />
                  )}
                  {option.label}
                </Button>
              );
            })}
          </div>
        </div>
      ))}
      <p className="text-caption text-muted-foreground tabular-nums">
        {t('variants.combinations', { count: combinations })}
      </p>
      {tooMany && (
        <p role="alert" className="text-caption text-destructive">
          {t('variants.tooMany')}
        </p>
      )}
      {error && (
        <p role="alert" className="text-caption text-destructive">
          {error}
        </p>
      )}
      <Button
        type="button"
        variant="outline"
        size="xl"
        fullWidth
        disabled={item.busy || tooMany}
        onClick={generate}
      >
        {t('variants.generate')}
      </Button>
      {item.data.variants.length > 0 && (
        <div className="divide-y divide-border/50 border-y border-border/50">
          {item.data.variants.map(variant => (
            <ShopItemVariantRow
              key={variant.id}
              variant={variant}
              label={labelOf(variant.key)}
              busy={item.busy}
              onSave={values => item.update(variant.id, values)}
            />
          ))}
        </div>
      )}
    </div>
  );
};
