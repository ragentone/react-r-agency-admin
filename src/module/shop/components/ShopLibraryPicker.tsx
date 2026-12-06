import { AppFormDrawer } from '@ui/patterns/drawer';
import { Input } from '@ui/shad-cn/components/input.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { useShopLibrary } from '../hooks/use.shop.library';
import type { IShopImage } from '../image.types';
import { copyLibraryItems } from '../library.api';
import type { ShopLibraryKind } from '../library.types';
import { ShopLibraryGrid } from './ShopLibraryGrid';
import { ShopLoadState } from './ShopLoadState';

/** Picks Mediathek items for an article; `max` limits the count. Opens fresh each time. */
export const ShopLibraryPicker: React.FC<{
  refType: 'item' | 'file' | 'category';
  kinds: ShopLibraryKind[];
  max: number;
  onPick: (images: IShopImage[]) => void;
  onClose: () => void;
}> = ({ refType, kinds, max, onPick, onClose }) => {
  const { t } = useTranslation('shop');
  // Flat list: media of every folder, no folder navigation inside the picker.
  const lib = useShopLibrary({ flat: true });
  const [picked, setPicked] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const data = lib.data;
  const items = data?.items.filter(item => kinds.includes(item.kind)) ?? [];

  const toggle = (id: string) =>
    setPicked(previous =>
      previous.includes(id)
        ? previous.filter(value => value !== id)
        : previous.length < max
          ? [...previous, id]
          : previous
    );

  const submit = async () => {
    setBusy(true);
    const result = await copyLibraryItems(picked, refType);
    setBusy(false);
    if (!result.ok) return toast.error(t(result.error ?? 'error.unknown'));
    onPick(result.data);
    onClose();
  };

  return (
    <AppFormDrawer
      open={true}
      onOpenChange={next => !next && onClose()}
      title={t('library.pickTitle')}
      size="full"
      bodyClassName="flex flex-col gap-4 px-0 pt-0"
      busy={busy}
      submitLabel={t('library.pickAction', { count: picked.length })}
      submitDisabled={picked.length === 0}
      onSubmit={() => void submit()}
    >
      <div className="px-4">
        <Input
          size="xl"
          type="search"
          aria-label={t('library.search')}
          placeholder={t('library.search')}
          value={lib.search}
          onChange={event => lib.setSearch(event.target.value)}
        />
      </div>
      {!data && <ShopLoadState error={lib.error} onRetry={lib.reload} />}
      {data && (
        <ShopLibraryGrid
          items={items}
          folders={[]}
          folderId={null}
          trail={[]}
          searching={lib.search.trim() !== ''}
          onFolder={() => undefined}
          onItem={item => toggle(item.id)}
          selected={id => picked.includes(id)}
        />
      )}
    </AppFormDrawer>
  );
};
