import { LayoutGrid, Plus } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { duplicateBlock, type PageBlock, SITE_PAGE_BLOCKS_MAX } from '../types';
import { blockLabel } from '../utils/meta';
import { BlockListItem } from './BlockListItem';
import { BlockPicker } from './BlockPicker';

export interface IAdminBlocksEditorProps {
  value: PageBlock[];
  onChange: (blocks: PageBlock[]) => void;
  disabled?: boolean;
}

/** Page builder: list of blocks – open one to edit, move / duplicate / delete (with undo). */
export const AdminBlocksEditor: React.FC<IAdminBlocksEditorProps> = ({
  value,
  onChange,
  disabled,
}) => {
  const { t } = useTranslation('admin-site');
  const [openId, setOpenId] = useState<string | null>(null);
  const [picking, setPicking] = useState(false);
  const scrollTo = useRef<string | null>(null);
  const full = value.length >= SITE_PAGE_BLOCKS_MAX;

  // Newly added block → scroll its header into view.
  useEffect(() => {
    if (!scrollTo.current) return;
    document
      .getElementById(`block-${scrollTo.current}`)
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    scrollTo.current = null;
  }, [value]);

  const update = (block: PageBlock) =>
    onChange(value.map(item => (item.id === block.id ? block : item)));

  const add = (block: PageBlock) => {
    const index = openId ? value.findIndex(item => item.id === openId) : -1;
    const next = [...value];
    next.splice(index >= 0 ? index + 1 : next.length, 0, block);
    onChange(next);
    setOpenId(block.id);
    setPicking(false);
    scrollTo.current = block.id;
  };

  const move = (index: number, delta: number) => {
    const next = [...value];
    const [block] = next.splice(index, 1);
    next.splice(index + delta, 0, block);
    onChange(next);
  };

  const duplicate = (index: number) => {
    const copy = duplicateBlock(value[index]);
    const next = [...value];
    next.splice(index + 1, 0, copy);
    onChange(next);
    setOpenId(copy.id);
    scrollTo.current = copy.id;
  };

  const remove = (index: number) => {
    const before = value;
    const block = value[index];
    onChange(value.filter((_, i) => i !== index));
    if (openId === block.id) setOpenId(null);
    toast(t('blocks.removed', { type: t(blockLabel(block), { defaultValue: block.type }) }), {
      action: { label: t('blocks.undo'), onClick: () => onChange(before) },
    });
  };

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <p className="text-caption font-medium text-foreground">{t('blocks.title')}</p>
        <span className="text-caption text-muted-foreground tabular-nums">
          {value.length} / {SITE_PAGE_BLOCKS_MAX}
        </span>
      </div>

      {value.length === 0 && !picking && (
        <div className="flex flex-col items-center rounded-2xl border-2 border-dashed border-border/50 px-6 py-8 text-center">
          <LayoutGrid className="size-6 text-muted-foreground" aria-hidden="true" />
          <p className="mt-2 text-body font-semibold">{t('blocks.emptyTitle')}</p>
          <p className="mt-0.5 text-caption text-muted-foreground">{t('blocks.empty')}</p>
        </div>
      )}

      <ol className="space-y-2">
        {value.map((block, index) => (
          <BlockListItem
            key={block.id}
            block={block}
            index={index}
            count={value.length}
            open={openId === block.id}
            full={full}
            disabled={disabled}
            takenAnchors={value
              .filter(item => item.id !== block.id && item.anchor)
              .map(item => item.anchor as string)}
            onToggle={() => setOpenId(openId === block.id ? null : block.id)}
            onMove={delta => move(index, delta)}
            onDuplicate={() => duplicate(index)}
            onRemove={() => remove(index)}
            onChange={update}
          />
        ))}
      </ol>

      <div className="mt-3">
        {picking ? (
          <BlockPicker onPick={add} onClose={() => setPicking(false)} />
        ) : (
          <button
            type="button"
            onClick={() => setPicking(true)}
            disabled={disabled || full}
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-dashed border-foreground/30 text-body font-bold transition-colors hover:bg-foreground/[0.04] disabled:opacity-50"
          >
            <Plus className="size-4" aria-hidden="true" />
            {openId ? t('blocks.addAfter') : t('blocks.add')}
          </button>
        )}
        {full && (
          <p className="mt-1.5 text-center text-caption text-muted-foreground">
            {t('blocks.full', { max: SITE_PAGE_BLOCKS_MAX })}
          </p>
        )}
      </div>
    </div>
  );
};
