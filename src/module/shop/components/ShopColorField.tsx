import { ResponsivePopover } from '@core/editor/shared';
import { cn } from '@ui/lib/utils';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { Field, FieldLabel } from '@ui/shad-cn/components/field.tsx';
import { Input } from '@ui/shad-cn/components/input.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

/** Preset swatches, black and white first (the shop is black and white). */
const PRESETS = [
  '#000000',
  '#ffffff',
  '#8b5a2b',
  '#d2b48c',
  '#c0c0c0',
  '#808080',
  '#b22222',
  '#ff8c00',
  '#f0e68c',
  '#228b22',
  '#1e90ff',
  '#4b0082',
];
const HEX = /^#[0-9a-fA-F]{6}$/;

/** Colour choice with shadcn parts: presets plus a hex field. Empty string = no colour. */
export const ShopColorField: React.FC<{
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
}> = ({ id, label, value, onChange }) => {
  const { t } = useTranslation('shop');
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(value);
  const valid = HEX.test(draft);

  const pick = (color: string) => {
    onChange(color);
    setDraft(color);
    setOpen(false);
  };

  return (
    <Field className="gap-1.5">
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <ResponsivePopover
        open={open}
        onOpenChange={next => {
          setOpen(next);
          if (next) setDraft(value);
        }}
        title={label}
        trigger={
          <Button
            id={id}
            type="button"
            variant="outline"
            size="xl"
            fullWidth
            className="justify-start gap-3 border-border/50 font-normal"
          >
            <span
              className="size-5 shrink-0 rounded-full border border-border/50"
              style={{ backgroundColor: value || 'transparent' }}
            />
            {value || t('variants.noColor')}
          </Button>
        }
      >
        <div className="space-y-4 p-3">
          <div className="grid grid-cols-6 gap-2">
            {PRESETS.map(color => (
              <button
                key={color}
                type="button"
                aria-label={color}
                aria-pressed={value === color}
                onClick={() => pick(color)}
                className={cn(
                  'size-10 rounded-full border border-border/50',
                  value === color && 'ring-2 ring-foreground ring-offset-2 ring-offset-background'
                )}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <Input
              size="xl"
              value={draft}
              onChange={event => setDraft(event.target.value)}
              placeholder="#a1b2c3"
              maxLength={7}
              aria-invalid={!valid}
              className="h-12 rounded-xl border-border/50 text-base"
            />
            <Button type="button" size="xl" disabled={!valid} onClick={() => pick(draft)}>
              {t('variants.useColor')}
            </Button>
          </div>
          <Button type="button" variant="ghost" size="xl" fullWidth onClick={() => pick('')}>
            {t('variants.noColor')}
          </Button>
        </div>
      </ResponsivePopover>
    </Field>
  );
};
