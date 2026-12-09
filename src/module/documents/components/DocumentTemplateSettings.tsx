import { AppDrawer } from '@ui/patterns/drawer';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { Label } from '@ui/shad-cn/components/label.tsx';
import { Switch } from '@ui/shad-cn/components/switch.tsx';
import { SlidersHorizontal } from 'lucide-react';
import React, { useState } from 'react';

import type { DocumentSettings, IDocumentSetting } from '../template.api';
import { DocumentLocalePicker } from './DocumentLocalePicker';

/**
 * Language and switches of the preview in a bottom drawer, opened by a button floating at the bottom
 * right of the preview. Every change re-renders the preview; "Speichern" stores the switches.
 */
export const DocumentTemplateSettings: React.FC<{
  items: IDocumentSetting[];
  values: DocumentSettings;
  onChange: (key: string, value: boolean) => void;
  locales: string[];
  locale: string;
  onLocaleChange: (locale: string) => void;
}> = ({ items, values, onChange, locales, locale, onLocaleChange }) => {
  const [open, setOpen] = useState(false);
  if (!items.length && locales.length < 2) return null;
  return (
    <>
      <Button
        className="absolute bottom-4 right-4 z-10 shadow-lg"
        onClick={() => setOpen(true)}
        aria-label="Sprache und Einstellungen der Vorschau"
      >
        <SlidersHorizontal />
        {locale.toUpperCase()} · Einstellungen
      </Button>
      <AppDrawer open={open} onOpenChange={setOpen} title="Einstellungen" size="auto" hideFooter>
        <DocumentLocalePicker locales={locales} value={locale} onChange={onLocaleChange} />
        <ul className="flex flex-col divide-y divide-border/50 border-t border-border/50">
          {items.map(item => {
            const id = `document-setting-${item.key}`;
            return (
              <li key={item.key} className="flex items-center gap-3 px-4 py-3">
                <div className="flex min-w-0 flex-1 flex-col">
                  <Label htmlFor={id} className="cursor-pointer font-semibold">
                    {item.label}
                  </Label>
                  {item.description && <span className="text-sm text-muted-foreground">{item.description}</span>}
                </div>
                <Switch
                  id={id}
                  checked={values[item.key] ?? item.default}
                  onCheckedChange={value => onChange(item.key, value)}
                />
              </li>
            );
          })}
        </ul>
      </AppDrawer>
    </>
  );
};
