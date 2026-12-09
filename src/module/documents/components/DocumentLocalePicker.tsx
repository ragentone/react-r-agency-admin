import { Label } from '@ui/shad-cn/components/label.tsx';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@ui/shad-cn/components/select.tsx';
import React from 'react';

/** Names of the languages in their own language; unknown codes show the code. */
const NAMES: Record<string, string> = { de: 'Deutsch', en: 'English', ru: 'Русский' };

/** Language of the preview (from the runtime's APP_LOCALES). Only for the preview, nothing is saved. */
export const DocumentLocalePicker: React.FC<{
  locales: string[];
  value: string;
  onChange: (locale: string) => void;
}> = ({ locales, value, onChange }) => {
  if (locales.length < 2) return null;
  return (
    <div className="flex items-center gap-3 px-4 py-3">
      <Label htmlFor="document-preview-locale" className="min-w-0 flex-1 font-semibold">
        Sprache der Vorschau
      </Label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger id="document-preview-locale" className="w-40 border-border/50">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {locales.map(locale => (
            <SelectItem key={locale} value={locale}>
              {NAMES[locale] ?? locale.toUpperCase()}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};
