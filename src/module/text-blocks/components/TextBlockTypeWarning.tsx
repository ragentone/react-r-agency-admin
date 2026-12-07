import { Alert, AlertDescription, AlertTitle } from '@ui/shad-cn/components/alert.tsx';
import { Checkbox } from '@ui/shad-cn/components/checkbox.tsx';
import { Label } from '@ui/shad-cn/components/label.tsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

/** Text of an HTML value without its tags, short. */
const plainText = (html: string): string =>
  (new DOMParser().parseFromString(html, 'text/html').body.textContent ?? '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 300);

/** Shown when an HTML block becomes plain text: the preview and a confirmation are required. */
export const TextBlockTypeWarning: React.FC<{
  html: string;
  confirmed: boolean;
  onConfirm: (confirmed: boolean) => void;
}> = ({ html, confirmed, onConfirm }) => {
  const { t } = useTranslation('text-blocks');
  const preview = plainText(html);
  return (
    <Alert className="border-border/50">
      <AlertTitle>{t('typeWarning.title')}</AlertTitle>
      <AlertDescription className="space-y-3">
        <p>{t('typeWarning.text')}</p>
        <p className="rounded-xl border border-border/50 p-3 text-body">
          {preview || t('typeWarning.empty')}
        </p>
        <div className="flex items-center gap-2">
          <Checkbox
            id="text-block-type-confirm"
            checked={confirmed}
            onCheckedChange={checked => onConfirm(checked === true)}
          />
          <Label htmlFor="text-block-type-confirm">{t('typeWarning.confirm')}</Label>
        </div>
      </AlertDescription>
    </Alert>
  );
};
