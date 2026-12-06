import { Button } from '@ui/shad-cn/components/button.tsx';
import { Input } from '@ui/shad-cn/components/input.tsx';
import { Pencil, Plus, Upload } from 'lucide-react';
import React, { useRef } from 'react';
import { useTranslation } from 'react-i18next';

import type { useShopLibrary } from '../hooks/use.shop.library';
import { SHOP_LIBRARY_ACCEPT, SHOP_LIBRARY_KINDS, type ShopLibraryKind } from '../library.types';
import { ShopSelect } from './ShopSelect';

/** Search, kind filter, folder actions and upload of the Mediathek. */
export const ShopLibraryToolbar: React.FC<{
  lib: ReturnType<typeof useShopLibrary>;
  onNewFolder: () => void;
  onEditFolder: (() => void) | null;
}> = ({ lib, onNewFolder, onEditFolder }) => {
  const { t } = useTranslation('shop');
  const picker = useRef<HTMLInputElement>(null);
  const kinds = [
    { value: 'all', label: t('library.kindAll') },
    ...SHOP_LIBRARY_KINDS.map(value => ({ value, label: t(`library.kind.${value}`) })),
  ];

  return (
    <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
      <div className="flex flex-1 flex-col gap-2 sm:flex-row">
        <Input
          size="xl"
          type="search"
          aria-label={t('library.search')}
          placeholder={t('library.search')}
          value={lib.search}
          onChange={event => lib.setSearch(event.target.value)}
          className="sm:max-w-sm"
        />
        <div className="sm:w-56">
          <ShopSelect
            id="shop-library-kind"
            aria-label={t('library.kindLabel')}
            value={lib.kind}
            options={kinds}
            onChange={value => lib.setKind(value as ShopLibraryKind | 'all')}
          />
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {onEditFolder && (
          <Button variant="outline" size="xl" onClick={onEditFolder}>
            <Pencil className="size-4" />
            {t('library.folderEdit')}
          </Button>
        )}
        <Button variant="outline" size="xl" onClick={onNewFolder}>
          <Plus className="size-4" />
          {t('library.folderAdd')}
        </Button>
        <Button size="xl" disabled={lib.busy} onClick={() => picker.current?.click()}>
          <Upload className="size-4" />
          {t('library.upload')}
        </Button>
        <input
          ref={picker}
          type="file"
          multiple={true}
          accept={SHOP_LIBRARY_ACCEPT}
          className="hidden"
          onChange={event => {
            const files = Array.from(event.target.files ?? []);
            event.target.value = '';
            if (files.length) void lib.upload(files);
          }}
        />
      </div>
    </div>
  );
};
