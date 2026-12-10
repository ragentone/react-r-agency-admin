import { usePageBlockRegistry } from '@core/blocks/use.page.blocks.ts';
import { X } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { createAppBlock, createBlock, type PageBlock, SITE_PAGE_BLOCK_TYPES } from '../types';
import { BLOCK_ICONS } from '../utils/meta';

const PICK_BUTTON =
  'flex min-h-20 flex-col items-start gap-1 rounded-xl border border-border/50 bg-background p-3 text-left transition-colors hover:border-foreground/30 active:bg-foreground/[0.04]';

/** Grid of block types – built-in ones, then the blocks registered by apps. */
export const BlockPicker: React.FC<{
  onPick: (block: PageBlock) => void;
  onClose: () => void;
}> = ({ onPick, onClose }) => {
  const { t } = useTranslation('admin-site');
  const apps = usePageBlockRegistry().list();
  return (
    <div className="rounded-2xl border border-border/50 bg-foreground/[0.02] p-3">
      <div className="mb-2 flex items-center justify-between pl-1">
        <p className="text-caption font-bold">{t('blocks.pickTitle')}</p>
        <button
          type="button"
          onClick={onClose}
          aria-label={t('pages.form.cancel')}
          className="grid size-8 place-items-center rounded-full hover:bg-foreground/10"
        >
          <X className="size-4" />
        </button>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {SITE_PAGE_BLOCK_TYPES.map(type => {
          const Icon = BLOCK_ICONS[type];
          return (
            <button
              key={type}
              type="button"
              onClick={() => onPick(createBlock(type) as PageBlock)}
              className={PICK_BUTTON}
            >
              <Icon className="size-5" aria-hidden="true" />
              <span className="text-body font-bold">{t(`blocks.type.${type}.label`)}</span>
              <span className="text-micro leading-snug text-muted-foreground">
                {t(`blocks.type.${type}.description`)}
              </span>
            </button>
          );
        })}
      </div>
      {apps.length > 0 && (
        <>
          <p className="mt-4 mb-2 pl-1 text-caption font-bold">{t('blocks.pickApps')}</p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {apps.map(definition => {
              const Icon = definition.icon;
              return (
                <button
                  key={definition.type}
                  type="button"
                  onClick={() => onPick(createAppBlock(definition))}
                  className={PICK_BUTTON}
                >
                  <Icon className="size-5" aria-hidden="true" />
                  <span className="text-body font-bold">
                    {t(definition.label, { defaultValue: definition.label })}
                  </span>
                  {definition.description && (
                    <span className="text-micro leading-snug text-muted-foreground">
                      {t(definition.description, { defaultValue: definition.description })}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};
