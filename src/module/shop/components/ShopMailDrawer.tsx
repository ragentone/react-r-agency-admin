import { AppDrawer } from '@ui/patterns/drawer';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { SHOP_DETAIL_DRAWER } from '../const';
import { ShopMailApi } from '../mail.api';
import type { IShopMailDetail, IShopMailDraft } from '../mail.types';
import { ShopLoadState } from './ShopLoadState';
import { ShopMailActions } from './ShopMailActions';
import { ShopMailForm } from './ShopMailForm';

/** Editor of one customer mail: subject, preheader, HTML text, preview, test mail, reset. */
export const ShopMailDrawer: React.FC<{
  mailKey: string | null;
  onOpenChange: (open: boolean) => void;
  onChanged: () => void;
}> = ({ mailKey, onOpenChange, onChanged }) => {
  const { t } = useTranslation('shop');
  const [detail, setDetail] = useState<IShopMailDetail | null>(null);
  const [draft, setDraft] = useState<IShopMailDraft | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!mailKey) return;
    let cancelled = false;
    void ShopMailApi.get(mailKey).then(result => {
      if (cancelled) return;
      const data = result.data ?? null;
      setError(result.ok ? null : (result.error ?? 'error.unknown'));
      setDetail(data);
      setDraft(data ? { subject: data.subject, preheader: data.preheader, html: data.html } : null);
    });
    return () => {
      cancelled = true;
    };
  }, [mailKey, tick]);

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
      open={mailKey !== null}
      onOpenChange={onOpenChange}
      title={mailKey ? t(`mails.keys.${mailKey}`) : ''}
      description={t('mails.subtitle')}
      direction="right"
      contentProps={SHOP_DETAIL_DRAWER}
      hideFooter
    >
      {!detail || !draft ? (
        <ShopLoadState error={error} onRetry={retry} />
      ) : (
        <div className="flex flex-col gap-6">
          <ShopMailForm draft={draft} placeholders={detail.placeholders} onChange={setDraft} />
          <ShopMailActions
            mailKey={detail.key}
            draft={draft}
            customized={detail.customized}
            onChanged={changed}
          />
        </div>
      )}
    </AppDrawer>
  );
};
