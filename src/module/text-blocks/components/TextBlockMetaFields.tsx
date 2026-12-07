import { Field, FieldLabel } from '@ui/shad-cn/components/field.tsx';
import { Input } from '@ui/shad-cn/components/input.tsx';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@ui/shad-cn/components/select.tsx';
import { Switch } from '@ui/shad-cn/components/switch.tsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { TEXT_BLOCK_TITLE_MAX, TEXT_BLOCK_TYPES } from '../const';
import type { ITextBlockMeta, TextBlockType } from '../types';

/** Key, title, type and visibility of a block. The key is fixed once saved; translations edit none of them. */
export const TextBlockMetaFields: React.FC<{
  isNew: boolean;
  translating: boolean;
  keyValue: string;
  onKeyChange: (key: string) => void;
  meta: ITextBlockMeta;
  onMetaChange: (meta: ITextBlockMeta) => void;
}> = ({ isNew, translating, keyValue, onKeyChange, meta, onMetaChange }) => {
  const { t } = useTranslation('text-blocks');
  return (
    <div className="flex flex-col gap-6">
      <Field className="gap-1.5">
        <FieldLabel htmlFor="text-block-key">{t('field.key')}</FieldLabel>
        <Input
          id="text-block-key"
          value={keyValue}
          disabled={!isNew}
          placeholder="shop.payment.transfer"
          onChange={event => onKeyChange(event.target.value.toLowerCase())}
          className="h-12 rounded-xl border-border/50 font-mono text-base"
        />
        <span className="text-caption text-muted-foreground">{t('field.keyHint')}</span>
      </Field>

      <Field className="gap-1.5">
        <FieldLabel htmlFor="text-block-title">{t('field.title')}</FieldLabel>
        <Input
          id="text-block-title"
          value={meta.title}
          maxLength={TEXT_BLOCK_TITLE_MAX}
          disabled={translating}
          onChange={event => onMetaChange({ ...meta, title: event.target.value })}
          className="h-12 rounded-xl border-border/50 text-base"
        />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field className="gap-1.5">
          <FieldLabel>{t('field.type')}</FieldLabel>
          <Select
            value={meta.type}
            disabled={translating}
            onValueChange={next => onMetaChange({ ...meta, type: next as TextBlockType })}
          >
            <SelectTrigger className="h-12 w-full rounded-xl border-border/50 text-base">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {TEXT_BLOCK_TYPES.map(item => (
                <SelectItem key={item} value={item}>
                  {t(`type.${item}`)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <Field orientation="horizontal" className="items-center justify-between gap-3">
          <FieldLabel htmlFor="text-block-public">{t('field.public')}</FieldLabel>
          <Switch
            id="text-block-public"
            checked={meta.visibility === 'public'}
            disabled={translating}
            onCheckedChange={checked =>
              onMetaChange({ ...meta, visibility: checked ? 'public' : 'internal' })
            }
          />
        </Field>
      </div>
    </div>
  );
};
