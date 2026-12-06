import { Button } from '@ui/shad-cn/components/button.tsx';
import { Images } from 'lucide-react';
import React, { useContext, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import type { IShopImage } from '../image.types';
import type { ShopLibraryKind } from '../library.types';
import { ShopLibraryPicker } from './ShopLibraryPicker';
import { ShopPickingContext } from './ShopPickingContext';

/** Button that opens the Mediathek picker; picked items come back as unsaved article copies. */
export const ShopLibraryPick: React.FC<{
  refType: 'item' | 'file' | 'category';
  kinds: ShopLibraryKind[];
  max: number;
  onPick: (images: IShopImage[]) => void;
}> = ({ refType, kinds, max, onPick }) => {
  const { t } = useTranslation('shop');
  const [open, setOpen] = useState(false);
  const setPicking = useContext(ShopPickingContext);
  useEffect(() => setPicking(open), [open, setPicking]);
  useEffect(() => () => setPicking(false), [setPicking]);
  return (
    <>
      <Button
        type="button"
        variant="outline"
        size="xl"
        fullWidth={true}
        disabled={max <= 0}
        onClick={() => setOpen(true)}
      >
        <Images className="size-4" />
        {t('library.pick')}
      </Button>
      {open && (
        <ShopLibraryPicker
          refType={refType}
          kinds={kinds}
          max={max}
          onPick={onPick}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
};
