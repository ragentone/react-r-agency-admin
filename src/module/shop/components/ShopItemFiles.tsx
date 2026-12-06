import { Button } from '@ui/shad-cn/components/button.tsx';
import { FileText, Film, Trash2 } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { ItemForm } from '../hooks/use.item.form';
import { SHOP_ITEM_FILE_MAX } from '../image.types';
import { formatSize } from '../library.types';
import { ShopLibraryPick } from './ShopLibraryPick';

/** PDFs and videos of an article, picked from the Mediathek. */
export const ShopItemFiles: React.FC<{ editor: ItemForm }> = ({ editor }) => {
  const { t } = useTranslation('shop');
  const { form, set } = editor;
  const files = form.files;

  return (
    <div className="space-y-3">
      {files.length > 0 && (
        <ul className="divide-y divide-border/50 rounded-xl border border-border/50">
          {files.map(file => {
            const Icon = file.kind === 'video' ? Film : FileText;
            return (
              <li key={file.id} className="flex items-center gap-3 p-3 text-sm">
                <Icon className="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-bold">
                    {file.title || t(`library.kind.${file.kind}`)}
                  </span>
                  <span className="text-caption text-muted-foreground tabular-nums">
                    {file.size ? formatSize(file.size) : ''}
                  </span>
                </span>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-md"
                  aria-label={t('items.files.remove')}
                  onClick={() =>
                    set(
                      'files',
                      files.filter(item => item.id !== file.id)
                    )
                  }
                >
                  <Trash2 />
                </Button>
              </li>
            );
          })}
        </ul>
      )}
      <ShopLibraryPick
        refType="file"
        kinds={['document', 'video']}
        max={SHOP_ITEM_FILE_MAX - files.length}
        onPick={picked => set('files', [...files, ...picked])}
      />
      <p className="text-caption text-muted-foreground">
        {t('items.files.hint', { max: SHOP_ITEM_FILE_MAX })}
      </p>
    </div>
  );
};
