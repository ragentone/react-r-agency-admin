import { Input } from '@ui/shad-cn/components/input.tsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { IShopMailDraft } from '../mail.types';
import { ShopPlaceholderEditor } from './ShopPlaceholderEditor';

/** Subject, preheader and the HTML text, with the placeholders this mail can use. */
export const ShopMailForm: React.FC<{
  draft: IShopMailDraft;
  placeholders: string[];
  onChange: (draft: IShopMailDraft) => void;
}> = ({ draft, placeholders, onChange }) => {
  const { t } = useTranslation('shop');
  const set = (field: keyof IShopMailDraft, value: string) =>
    onChange({ ...draft, [field]: value });

  return (
    <div className="flex flex-col gap-4">
      <label className="flex flex-col gap-1">
        <span className="text-muted-foreground">{t('mails.fields.subject')}</span>
        <Input
          value={draft.subject}
          maxLength={200}
          className="h-10 rounded-md border-border/50"
          onChange={event => set('subject', event.target.value)}
        />
      </label>
      <label className="flex flex-col gap-1">
        <span className="text-muted-foreground">{t('mails.fields.preheader')}</span>
        <Input
          value={draft.preheader}
          maxLength={200}
          className="h-10 rounded-md border-border/50"
          onChange={event => set('preheader', event.target.value)}
        />
      </label>
      <div className="flex flex-col gap-2">
        <span className="text-muted-foreground">{t('mails.fields.body')}</span>
        <ShopPlaceholderEditor
          value={draft.html}
          keys={placeholders}
          onChange={html => set('html', html)}
        />
      </div>
    </div>
  );
};
