import { AppFormDrawer } from '@ui/patterns/drawer';
import { Field, FieldLabel } from '@ui/shad-cn/components/field.tsx';
import { Input } from '@ui/shad-cn/components/input.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { LegalPageAdminApi } from '../api';
import { LEGAL_NAME_MAX, LEGAL_RESERVED_SLUGS, LEGAL_SLUG_MAX, legalSlugFromName } from '../const';

/** New legal page: only the name is needed; title and text are set in the editor. */
export const NewLegalPageDrawer: React.FC<{
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Slugs that exist already. */
  taken: string[];
  onCreated: (slug: string) => void;
}> = ({ open, onOpenChange, taken, onCreated }) => {
  const { t } = useTranslation('legal');
  const { t: tb } = useTranslation('text-blocks');
  const [name, setName] = useState('');
  const [busy, setBusy] = useState(false);

  const cleanName = name.trim();
  const slug = legalSlugFromName(cleanName);
  // The name becomes the link address (/link/<slug>): check it before saving.
  const problem = !cleanName
    ? null
    : !slug
      ? 'noLetters'
      : slug.length > LEGAL_SLUG_MAX
        ? 'tooLong'
        : (LEGAL_RESERVED_SLUGS as readonly string[]).includes(slug)
          ? 'reserved'
          : taken.includes(slug)
            ? 'taken'
            : null;
  const nameOk = !!slug && problem === null;

  const submit = async () => {
    setBusy(true);
    const result = await LegalPageAdminApi.save(
      slug,
      { name: cleanName, title: cleanName, content: '' },
      true
    );
    setBusy(false);
    if (!result.ok) {
      toast.error(t(`errors.${result.error}`, { defaultValue: tb('error.unknown') }));
      return;
    }
    toast.success(t('created'));
    onCreated(slug);
    onOpenChange(false);
  };

  return (
    <AppFormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={t('newPage.title')}
      size="auto"
      busy={busy}
      submitLabel={t('newPage.submit')}
      submitDisabled={!nameOk}
      onSubmit={() => void submit()}
    >
      <div className="flex flex-col gap-6 p-4 md:p-6">
        <Field className="gap-1.5">
          <FieldLabel htmlFor="legal-name">{t('newPage.name')}</FieldLabel>
          <Input
            id="legal-name"
            value={name}
            maxLength={LEGAL_NAME_MAX}
            onChange={event => setName(event.target.value)}
            className="h-12 rounded-xl border-border/50 text-base"
          />
          <span
            className={problem ? 'text-caption text-destructive' : 'text-caption text-muted-foreground'}
          >
            {problem
              ? t(`newPage.problem.${problem}`, { max: LEGAL_SLUG_MAX })
              : nameOk
                ? t('newPage.preview', { slug })
                : t('newPage.nameHint')}
          </span>
        </Field>
      </div>
    </AppFormDrawer>
  );
};
