import { LazyHtmlEditor } from '@core/editor/html/lazy.html-editor.tsx';
import { Field, FieldLabel } from '@ui/shad-cn/components/field.tsx';
import { Input } from '@ui/shad-cn/components/input.tsx';
import { Switch } from '@ui/shad-cn/components/switch.tsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { SHOP_ITEM_LIMITS } from '../const';
import type { ItemForm } from '../hooks/use.item.form';
import { ShopField } from './ShopField';
import { ShopTextarea } from './ShopTextarea';

export const ShopItemGeneral: React.FC<{ editor: ItemForm }> = ({ editor }) => {
  const { t } = useTranslation('shop');
  const { form, set, errorOf } = editor;
  return (
    <>
      <ShopField
        id="shop-item-title"
        label={t('items.name')}
        value={form.title}
        maxLength={SHOP_ITEM_LIMITS.title}
        error={errorOf('title')}
        onChange={value => set('title', value)}
      />
      <ShopTextarea
        id="shop-item-short"
        label={t('items.shortDescription')}
        value={form.shortDescription}
        maxLength={SHOP_ITEM_LIMITS.shortDescription}
        hint={t('items.shortHint')}
        error={errorOf('shortDescription')}
        onChange={value => set('shortDescription', value)}
      />
      <Field className="gap-1.5">
        <FieldLabel htmlFor="shop-item-description">{t('items.description')}</FieldLabel>
        <LazyHtmlEditor
          id="shop-item-description"
          value={form.description}
          onChange={html => set('description', html)}
          headingLevels={[2, 3, 4]}
          features={{ preset: 'basic', emoji: false }}
          minHeight={220}
          stickyToolbar
          className="rounded-xl"
        />
      </Field>
      <label className="flex min-h-14 cursor-pointer items-center justify-between gap-4">
        <span>
          <span className="block text-body font-bold">{t('items.active')}</span>
          <span className="block text-caption text-muted-foreground">
            {form.publishAt ? t('items.scheduledHint') : t('items.activeHint')}
          </span>
        </span>
        <Switch
          checked={form.active && !form.publishAt}
          disabled={Boolean(form.publishAt)}
          onCheckedChange={value => set('active', value)}
        />
      </label>
      {form.type === 'service' && (
        <label className="flex min-h-14 cursor-pointer items-center justify-between gap-4">
          <span>
            <span className="block text-body font-bold">{t('items.requestUpload')}</span>
            <span className="block text-caption text-muted-foreground">
              {t('items.requestUploadHint')}
            </span>
          </span>
          <Switch
            checked={form.requestUpload}
            onCheckedChange={value => set('requestUpload', value)}
          />
        </label>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <Field className="gap-1.5">
          <FieldLabel htmlFor="shop-item-publish">{t('items.publishAt')}</FieldLabel>
          <Input
            id="shop-item-publish"
            type="datetime-local"
            value={form.publishAt}
            onChange={event => set('publishAt', event.target.value)}
            className="h-12 rounded-xl border-border/50 text-base"
          />
          <p className="text-caption text-muted-foreground">{t('items.publishHint')}</p>
          {errorOf('publishAt') && (
            <p role="alert" className="text-caption text-destructive">
              {errorOf('publishAt')}
            </p>
          )}
        </Field>
        <Field className="gap-1.5" data-invalid={errorOf('hideAt') ? true : undefined}>
          <FieldLabel htmlFor="shop-item-hide">{t('items.hideAt')}</FieldLabel>
          <Input
            id="shop-item-hide"
            type="datetime-local"
            value={form.hideAt}
            onChange={event => set('hideAt', event.target.value)}
            className="h-12 rounded-xl border-border/50 text-base"
          />
          <p className="text-caption text-muted-foreground">{t('items.hideHint')}</p>
          {errorOf('hideAt') && (
            <p role="alert" className="text-caption text-destructive">
              {errorOf('hideAt')}
            </p>
          )}
        </Field>
      </div>
    </>
  );
};
