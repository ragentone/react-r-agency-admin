import { ConfirmPopoverButton } from '@ui/components/ConfirmPopoverButton.tsx';
import { AppFormDrawer } from '@ui/patterns/drawer';
import { Field, FieldLabel } from '@ui/shad-cn/components/field.tsx';
import { Input } from '@ui/shad-cn/components/input.tsx';
import { Switch } from '@ui/shad-cn/components/switch.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { TextBlockPicker } from '../../text-blocks/components/TextBlockPicker';
import { TextBlockValue } from '../../text-blocks/components/TextBlockValue';
import { useTextBlocks } from '../../text-blocks/use.text.blocks';
import { LegalPageAdminApi } from '../api';
import { LEGAL_TITLE_MAX } from '../const';
import type { ILegalPageItem } from '../types';

/** Editor of one legal page: title and content. The internal name is shown in the header only. */
export const LegalPageDrawer: React.FC<{
  page: ILegalPageItem;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onChanged: () => void;
}> = ({ page, open, onOpenChange, onChanged }) => {
  const { t } = useTranslation('legal');
  const { t: tb } = useTranslation('text-blocks');
  const textBlocks = useTextBlocks();

  const [title, setTitle] = useState(page.title);
  const [content, setContent] = useState(page.content);
  const [busy, setBusy] = useState(false);
  const [active, setActive] = useState(page.isActive);

  const cleanTitle = title.trim();
  const changed = cleanTitle !== page.title || content !== page.content;

  const save = async () => {
    setBusy(true);
    const result = await LegalPageAdminApi.save(
      page.slug,
      { title: cleanTitle, content },
      false
    );
    setBusy(false);
    if (!result.ok) {
      toast.error(t(`errors.${result.error}`, { defaultValue: tb('error.unknown') }));
      return;
    }
    toast.success(t('saved'));
    onChanged();
    onOpenChange(false);
  };

  const toggle = async (next: boolean) => {
    setBusy(true);
    const result = await LegalPageAdminApi.setActive(page.slug, next);
    setBusy(false);
    if (!result.ok) {
      toast.error(t(`errors.${result.error}`, { defaultValue: tb('error.unknown') }));
      return;
    }
    setActive(next);
    onChanged();
  };

  const remove = async () => {
    setBusy(true);
    const result = await LegalPageAdminApi.remove(page.slug);
    setBusy(false);
    if (!result.ok) {
      toast.error(t(`errors.${result.error}`, { defaultValue: tb('error.unknown') }));
      return;
    }
    toast.success(t('deleted'));
    onChanged();
    onOpenChange(false);
  };

  return (
    <AppFormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={page.name || page.slug}
      size="full"
      wide
      bodyClassName="px-0 pt-0"
      busy={busy}
      submitLabel={t('save')}
      submitDisabled={!cleanTitle || cleanTitle.length > LEGAL_TITLE_MAX || !changed}
      secondaryAction={
        page.isProtected ? undefined : (
        <ConfirmPopoverButton
          type="button"
          variant="outline"
          size="xl"
          side="top"
          confirmVariant="destructive"
          title={t('delete.title')}
          confirmLabel={t('delete.confirm')}
          onConfirm={() => void remove()}
        >
          {t('delete.button')}
        </ConfirmPopoverButton>
        )
      }
      onSubmit={() => void save()}
    >
      <div className="flex flex-col gap-6 p-4 md:p-6">
        <Field orientation="horizontal" className="items-center justify-between gap-4">
          <div className="flex flex-col gap-0.5">
            <FieldLabel htmlFor="legal-page-active">{t('editor.active')}</FieldLabel>
            <span className="text-caption text-muted-foreground">{t('editor.activeHint')}</span>
          </div>
          <Switch
            id="legal-page-active"
            checked={active}
            disabled={busy}
            onCheckedChange={next => void toggle(next)}
          />
        </Field>
        {page.isProtected && (
          <p className="text-caption text-muted-foreground">{t('editor.protected')}</p>
        )}
        <Field className="gap-1.5">
          <FieldLabel htmlFor="legal-page-title">{t('editor.title')}</FieldLabel>
          <div className="relative">
            <Input
              id="legal-page-title"
              value={title}
              maxLength={LEGAL_TITLE_MAX}
              onChange={event => setTitle(event.target.value)}
              className="h-12 rounded-xl border-border/50 pr-12 text-base"
            />
            <div className="absolute inset-y-0 right-2 flex items-center">
              <TextBlockPicker blocks={textBlocks.blocks} onPick={token => setTitle(title + token)} />
            </div>
          </div>
        </Field>
        <Field className="gap-1.5">
          <FieldLabel htmlFor="legal-page-content">{t('editor.content')}</FieldLabel>
          <TextBlockValue
            id="legal-page-content"
            type="html"
            value={content}
            blocks={textBlocks.blocks}
            exclude={null}
            onChange={setContent}
          />
        </Field>
      </div>
    </AppFormDrawer>
  );
};
