import { Badge } from '@ui/shad-cn/components/badge.tsx';
import { AppDrawer } from '@ui/patterns/drawer';
import React, { type CSSProperties, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { ShopMailApi } from '../mail.api';
import type { IShopMailDetail, IShopMailDraft, IShopMailTarget } from '../mail.types';
import { ShopLoadState } from './ShopLoadState';
import { ShopMailActions } from './ShopMailActions';
import { ShopMailForm } from './ShopMailForm';

/** Wider than the shared detail drawer: the mail body needs room for the HTML editor. */
const MAIL_DRAWER = {
  style: { '--drawer-content-width': 'min(96dvw, 72rem)' } as CSSProperties,
};

/** Editor of one customer mail in one language: subject, preheader, HTML text, preview, test mail, reset. */
export const ShopMailDrawer: React.FC<{
  target: IShopMailTarget | null;
  onOpenChange: (open: boolean) => void;
  onChanged: () => void;
}> = ({ target, onOpenChange, onChanged }) => {
  const { t } = useTranslation('shop');
  const [detail, setDetail] = useState<IShopMailDetail | null>(null);
  const [draft, setDraft] = useState<IShopMailDraft | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);
  const mailKey = target?.key ?? null;
  const locale = target?.locale ?? null;

  useEffect(() => {
    if (!mailKey || !locale) return;
    let cancelled = false;
    void ShopMailApi.get(mailKey, locale).then(result => {
      if (cancelled) return;
      const data = result.data ?? null;
      setError(result.ok ? null : (result.error ?? 'error.unknown'));
      setDetail(data);
      setDraft(data ? { subject: data.subject, preheader: data.preheader, html: data.html } : null);
    });
    return () => {
      cancelled = true;
    };
  }, [mailKey, locale, tick]);

  /** Loads the mail again from the server (after a retry). */
  const retry = () => {
    setError(null);
    setTick(value => value + 1);
  };

  /** After a save or reset the list and the text are loaded again. */
  const changed = () => {
    retry();
    onChanged();
  };

  return (
    <AppDrawer
      open={target !== null}
      onOpenChange={onOpenChange}
      title={target ? t(`mails.keys.${target.key}`) : ''}
      description={target ? t(`mails.languages.${target.locale}`) : ''}
      direction="right"
      contentProps={MAIL_DRAWER}
      hideFooter
    >
      {!detail || !draft ? (
        <ShopLoadState error={error} onRetry={retry} />
      ) : (
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline" className="border-border/50 uppercase">
              {detail.key}
            </Badge>
            <Badge variant="outline" className="border-border/50 uppercase">
              {detail.locale}
            </Badge>
          </div>
          <ShopMailForm draft={draft} placeholders={detail.placeholders} onChange={setDraft} />
          <ShopMailActions
            mailKey={detail.key}
            locale={detail.locale}
            draft={draft}
            customized={detail.customized}
            onChanged={changed}
          />
        </div>
      )}
    </AppDrawer>
  );
};
