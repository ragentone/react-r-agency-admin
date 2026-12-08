import { ConfirmPopoverButton } from '@ui/components/ConfirmPopoverButton.tsx';
import { AppFormDrawer } from '@ui/patterns/drawer';
import { Alert, AlertDescription } from '@ui/shad-cn/components/alert.tsx';
import { Field, FieldLabel } from '@ui/shad-cn/components/field.tsx';
import { Tabs, TabsList, TabsTrigger } from '@ui/shad-cn/components/tabs.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Info } from 'lucide-react';
import { toast } from 'sonner';

import { useLocales } from '../../admin-locales/use.locales';
import { TextBlockAdminApi } from '../api';
import {
  TEXT_BLOCK_KEY_MAX,
  TEXT_BLOCK_KEY_PATTERN,
  TEXT_BLOCK_SOURCE_LOCALE,
} from '../const';
import type { ITextBlockItem, ITextBlockMeta, TextBlockType } from '../types';
import { TextBlockMetaFields } from './TextBlockMetaFields';
import { TextBlockTypeWarning } from './TextBlockTypeWarning';
import { TextBlockValue } from './TextBlockValue';

const EMPTY_META: ITextBlockMeta = { title: '', type: 'text', visibility: 'internal' };
/** First tab: key, title, type and visibility (the same for all languages). */
const META_TAB = 'meta';

/** Create (`block` = null) or change a block. Other languages are translations of the English base text. */
export const TextBlockDrawer: React.FC<{
  block: ITextBlockItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSaved: () => void;
  blocks: ITextBlockItem[];
  /** New block only: key fixed (e.g. the legal pages). */
  presetKey?: string;
  /** New block only: title, type and visibility to start with. */
  presetMeta?: ITextBlockMeta;
  /** Keys removed by the delete button (default: this block). */
  removeKeys?: string[];
  /** Shows the delete button (default true). */
  canDelete?: boolean;
}> = ({
  block,
  open,
  onOpenChange,
  onSaved,
  blocks,
  presetKey,
  presetMeta,
  removeKeys,
  canDelete = true,
}) => {
  const { t } = useTranslation('text-blocks');
  const { locales } = useLocales();
  const localeCodes = locales.length
    ? locales.filter(item => item.active).map(item => item.code)
    : [TEXT_BLOCK_SOURCE_LOCALE];
  const [keyValue, setKeyValue] = useState(block?.key ?? presetKey ?? '');
  const [meta, setMeta] = useState<ITextBlockMeta>(
    block
      ? { title: block.title, type: block.type, visibility: block.visibility }
      : (presetMeta ?? EMPTY_META)
  );
  const [drafts, setDrafts] = useState<Record<string, string>>(block?.values ?? {});
  const [locale, setLocale] = useState<string>(!block ? META_TAB : TEXT_BLOCK_SOURCE_LOCALE);
  const [confirmed, setConfirmed] = useState(false);
  const [busy, setBusy] = useState(false);

  const isNew = !block;
  const onMeta = locale === META_TAB;
  const translating = locale !== META_TAB && locale !== TEXT_BLOCK_SOURCE_LOCALE;
  const keyOk =
    keyValue.trim().length > 0 &&
    keyValue.trim().length <= TEXT_BLOCK_KEY_MAX &&
    TEXT_BLOCK_KEY_PATTERN.test(keyValue.trim());
  // An HTML block that becomes plain text: the base text loses its formatting.
  const losesFormat = Boolean(block) && block?.type === 'html' && meta.type !== 'html';
  const submitDisabled =
    !meta.title.trim() || (isNew && !keyOk) || (losesFormat && !confirmed && !translating);

  // Saves the base text first, then every translation whose text changed (all languages, not only the open tab).
  const save = async () => {
    const key = isNew ? keyValue.trim() : (block?.key ?? '');
    const settings = { ...meta, title: meta.title.trim() };
    const base = TEXT_BLOCK_SOURCE_LOCALE;
    const changed = localeCodes.filter(
      code => code !== base && (drafts[code] ?? '') !== (block?.values?.[code] ?? '')
    );
    setBusy(true);
    let result = await TextBlockAdminApi.save(key, settings, base, drafts[base] ?? '');
    for (const code of changed) {
      if (!result.ok) break;
      result = await TextBlockAdminApi.save(key, settings, code, drafts[code] ?? '');
    }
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
    let failed: string | null = null;
    for (const key of removeKeys ?? [block.key]) {
      const result = await TextBlockAdminApi.remove(key);
      if (!result.ok) {
        failed = result.error;
        break;
      }
    }
    setBusy(false);
    if (failed) {
      toast.error(t(failed));
      return;
    }
    toast.success(t('deleted'));
    onSaved();
    onOpenChange(false);
  };

  const remover = block && !translating && canDelete && (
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
      wide
      bodyClassName="px-0 pt-0"
      busy={busy}
      submitLabel={t('save')}
      submitDisabled={submitDisabled}
      secondaryAction={remover || undefined}
      onSubmit={() => void save()}
    >
      <div className="flex flex-col gap-6 p-4 md:p-6">
        <Tabs value={locale} onValueChange={setLocale}>
          <TabsList className="w-full justify-start">
            <TabsTrigger value={META_TAB}>{t('tab.meta')}</TabsTrigger>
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

        {onMeta ? (
          <>
            <TextBlockMetaFields
              isNew={isNew && !presetKey}
              keyValue={keyValue}
              onKeyChange={setKeyValue}
              meta={meta}
              onMetaChange={setMeta}
            />
            {losesFormat && (
              <TextBlockTypeWarning
                html={drafts[TEXT_BLOCK_SOURCE_LOCALE] ?? ''}
                confirmed={confirmed}
                onConfirm={setConfirmed}
              />
            )}
          </>
        ) : (
          <>
            {translating && (
              <Alert className="border-border/50">
                <Info aria-hidden="true" />
                <AlertDescription>{t('metaHint')}</AlertDescription>
              </Alert>
            )}
            <Field className="gap-1.5">
              <FieldLabel htmlFor={`text-block-value-${locale}`}>{t('field.value')}</FieldLabel>
              <TextBlockValue
                key={locale}
                id={`text-block-value-${locale}`}
                type={valueType}
                value={drafts[locale] ?? ''}
                blocks={blocks}
                exclude={keyValue.trim() || null}
                onChange={value => setDrafts({ ...drafts, [locale]: value })}
              />
            </Field>
          </>
        )}
      </div>
    </AppFormDrawer>
  );
};
