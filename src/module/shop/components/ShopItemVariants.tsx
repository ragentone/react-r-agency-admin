import { Button } from '@ui/shad-cn/components/button.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useTextBlockText } from '../../text-blocks/text.block.resolve';
import { useItemVariants } from '../hooks/use.item.variants';
import { useShopVariants } from '../hooks/use.shop.variants';
import { SHOP_VARIANT_LIMITS } from '../variant.types';
import { ShopItemVariantRow } from './ShopItemVariantRow';
import { ShopLoadState } from './ShopLoadState';
import { ShopVariantTree } from './ShopVariantTree';

/** Options of an article, then the generated combinations as a table (Shopware style). */
export const ShopItemVariants: React.FC<{ itemId: string }> = ({ itemId }) => {
  const { t } = useTranslation('shop');
  const groups = useShopVariants();
  const text = useTextBlockText();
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
  // Names and labels may hold text blocks (`{{i18n:…}}`): shown in the admin language.
  const shown = groups.groups.map(group => ({
    ...group,
    name: text(group.name),
    options: group.options.map(option => ({ ...option, label: text(option.label) })),
  }));
  const labels = new Map(
    shown.flatMap(group => group.options.map(option => [option.id, option.label] as const))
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
    <div className="space-y-6">
      <section className="space-y-3">
        <div>
          <h3 className="text-body font-bold">{t('variants.itemTitle')}</h3>
          <p className="text-caption text-muted-foreground">{t('variants.itemHint')}</p>
        </div>
        <ShopVariantTree groups={shown} selected={selected} busy={item.busy} onToggle={toggle} />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-caption text-muted-foreground tabular-nums">
            {t('variants.combinations', { count: combinations })}
          </p>
          <Button
            type="button"
            variant="outline"
            size="lg"
            disabled={item.busy || tooMany}
            onClick={generate}
          >
            {t('variants.generate')}
          </Button>
        </div>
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
      </section>

      {item.data.variants.length > 0 && (
        <section className="space-y-2">
          <h3 className="text-body font-bold">{t('variants.listTitle')}</h3>
          <ul className="rounded-lg border border-border/50 p-1">
            {item.data.variants.map(variant => (
              <ShopItemVariantRow
                key={variant.id}
                variant={variant}
                label={labelOf(variant.key)}
                busy={item.busy}
                onSave={values => item.update(variant.id, values)}
              />
            ))}
          </ul>
        </section>
      )}
    </div>
  );
};
