import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import type { ShopAdmin } from '../hooks/use.shop.admin';
import type { IShopNumberRange } from '../types';
import { formatShopNumber } from '../utils';
import { ShopNumberDrawer } from './ShopNumberDrawer';
import { ShopRow } from './ShopRow';

export const ShopNumberTab: React.FC<{ admin: ShopAdmin; ranges: IShopNumberRange[] }> = ({
  admin,
  ranges,
}) => {
  const { t } = useTranslation('shop');
  const [edit, setEdit] = useState<{ range: IShopNumberRange | null; open: boolean; key: number }>({
    range: null,
    open: false,
    key: 0,
  });

  return (
    <>
      {ranges.map(range => (
        <ShopRow
          key={range.key}
          title={t(`numbers.type.${range.key}`)}
          value={t('numbers.nextValue', { number: formatShopNumber(range) })}
          onClick={() => setEdit(previous => ({ range, open: true, key: previous.key + 1 }))}
        />
      ))}
      {edit.range && (
        <ShopNumberDrawer
          key={edit.key}
          admin={admin}
          range={edit.range}
          open={edit.open}
          onOpenChange={open => setEdit(previous => ({ ...previous, open }))}
        />
      )}
    </>
  );
};
