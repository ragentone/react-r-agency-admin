import { ConfirmPopoverButton } from '@ui/components/ConfirmPopoverButton.tsx';
import { AppFormDrawer } from '@ui/patterns/drawer';
import { Field, FieldLabel } from '@ui/shad-cn/components/field.tsx';
import { Tabs, TabsList, TabsTrigger } from '@ui/shad-cn/components/tabs.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { useLocales } from '../../admin-locales/use.locales';
import { TextBlockAdminApi } from '../api';
import {
  TEXT_BLOCK_KEY_MAX,
  TEXT_BLOCK_KEY_PATTERN,
  TEXT_BLOCK_SOURCE_LOCALE,
} from '../const';
import type { ITextBlockItem, ITextBlockMeta, TextBlockLocale, TextBlockType } from '../types';
import { TextBlockMetaFields } from './TextBlockMetaFields';
import { TextBlockTypeWarning } from './TextBlockTypeWarning';
import { TextBlockValue } from './TextBlockValue';

const EMPTY_META: ITextBlockMeta = { title: '', type: 'text', visibility: 'internal' };

/** Create (`block` = null) or change a block. Other languages are translations of the English base text. */
export const TextBlockDrawer: React.FC<{
  block: ITextBlockItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSaved: () => void;
}> = ({ block, open, onOpenChange, onSaved }) => {
  const { t } = useTranslation('text-blocks');
  const { locales } = useLocales();
  const localeCodes = locales.length
    ? locales.filter(item => item.active).map(item => item.code)
    : [TEXT_BLOCK_SOURCE_LOCALE];
  const [keyValue, setKeyValue] = useState(block?.key ?? '');
  const [meta, setMeta] = useState<ITextBlockMeta>(
    block ? { title: block.title, type: block.type, visibility: block.visibility } : EMPTY_META
  );
  const [drafts, setDrafts] = useState<Record<string, string>>(block?.values ?? {});
  const [locale, setLocale] = useState<TextBlockLocale>(TEXT_BLOCK_SOURCE_LOCALE);
  const [confirmed, setConfirmed] = useState(false);
  const [busy, setBusy] = useState(false);

  const isNew = !block;
  const translating = locale !== TEXT_BLOCK_SOURCE_LOCALE;
  const keyOk =
    keyValue.trim().length > 0 &&
    keyValue.trim().length <= TEXT_BLOCK_KEY_MAX &&
    TEXT_BLOCK_KEY_PATTERN.test(keyValue.trim());
  // An HTML block that becomes plain text: the base text loses its formatting.
  const losesFormat = Boolean(block) && block?.type === 'html' && meta.type !== 'html';
  const submitDisabled =
    !meta.title.trim() || (isNew && !keyOk) || (losesFormat && !confirmed && !translating);

  const save = async () => {
    const key = isNew ? keyValue.trim() : (block?.key ?? '');
    setBusy(true);
    const result = await TextBlockAdminApi.save(
      key,
      { ...meta, title: meta.title.trim() },
      locale,
      drafts[locale] ?? ''
    );
    setBusy(false);
    if (!result.ok) {
      toast.error(t(result.error));
      return;
    }
    toast.success(t('saved'));
    onSaved();
    onOpenChange(false);
  };

  const remove = async () => {
    if (!block) return;
    setBusy(true);
    const result = await TextBlockAdminApi.remove(block.key);
    setBusy(false);
    if (!result.ok) {
      toast.error(t(result.error));
      return;
    }
    toast.success(t('deleted'));
    onSaved();
    onOpenChange(false);
  };

  const remover = block && !translating && (
    <ConfirmPopoverButton
      type="button"
      variant="outline"
      size="xl"
      side="top"
      confirmVariant="destructive"
      title={t('deleteTitle')}
      confirmLabel={t('delete')}
      onConfirm={() => void remove()}
    >
      {t('delete')}
    </ConfirmPopoverButton>
  );

  const valueType: TextBlockType = translating ? (block?.type ?? meta.type) : meta.type;

  return (
    <AppFormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={isNew ? t('drawer.new') : t('drawer.edit', { key: block?.key })}
      size="full"
      bodyClassName="px-0 pt-0"
      busy={busy}
      submitLabel={t('save')}
      submitDisabled={submitDisabled}
      secondaryAction={remover || undefined}
      onSubmit={() => void save()}
    >
      <div className="flex flex-col gap-6 p-4 md:p-6">
        <Tabs value={locale} onValueChange={next => setLocale(next as TextBlockLocale)}>
          <TabsList className="w-full justify-start">
            {localeCodes.map(item => (
              <TabsTrigger
                key={item}
                value={item}
                disabled={isNew && item !== TEXT_BLOCK_SOURCE_LOCALE}
              >
                {item.toUpperCase()}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        {translating && <p className="text-caption text-muted-foreground">{t('metaHint')}</p>}

        <TextBlockMetaFields
          isNew={isNew}
          translating={translating}
          keyValue={keyValue}
          onKeyChange={setKeyValue}
          meta={meta}
          onMetaChange={setMeta}
        />

        {losesFormat && !translating && (
          <TextBlockTypeWarning
            html={drafts[TEXT_BLOCK_SOURCE_LOCALE] ?? ''}
            confirmed={confirmed}
            onConfirm={setConfirmed}
          />
        )}

        <Field className="gap-1.5">
          <FieldLabel htmlFor={`text-block-value-${locale}`}>{t('field.value')}</FieldLabel>
          <TextBlockValue
            key={locale}
            id={`text-block-value-${locale}`}
            type={valueType}
            value={drafts[locale] ?? ''}
            onChange={value => setDrafts({ ...drafts, [locale]: value })}
          />
        </Field>
      </div>
    </AppFormDrawer>
  );
};
