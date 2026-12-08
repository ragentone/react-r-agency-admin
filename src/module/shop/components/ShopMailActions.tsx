import { Button } from '@ui/shad-cn/components/button.tsx';
import { Input } from '@ui/shad-cn/components/input.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { ShopMailApi } from '../mail.api';
import type { IShopMailDraft, IShopMailPreview } from '../mail.types';
import { ShopMailPreview } from './ShopMailPreview';

type Busy = 'preview' | 'test' | 'save' | 'reset' | null;

/** Preview, test mail, save and reset. */
export const ShopMailActions: React.FC<{
  mailKey: string;
  locale: string;
  draft: IShopMailDraft;
  customized: boolean;
  onChanged: () => void;
}> = ({ mailKey, locale, draft, customized, onChanged }) => {
  const { t } = useTranslation('shop');
  /** The preview remembers the draft it was made from; a changed draft hides it. */
  const [preview, setPreview] = useState<{ draft: IShopMailDraft; data: IShopMailPreview } | null>(
    null
  );
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState<Busy>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  /** Runs one request, shows the result as a toast and reports whether it worked. */
  const act = async (
    name: Exclude<Busy, null>,
    request: () => Promise<{ ok: boolean; error?: string | null }>,
    done: string
  ) => {
    setBusy(name);
    const result = await request();
    setBusy(null);
    if (!result.ok) {
      toast.error(t(result.error ?? 'error.unknown'));
      return false;
    }
    toast.success(t(done));
    return true;
  };

  const showPreview = async () => {
    setBusy('preview');
    const result = await ShopMailApi.preview(mailKey, locale, draft);
    setBusy(null);
    if (result.ok && result.data) setPreview({ draft, data: result.data });
    else toast.error(t(result.error ?? 'error.unknown'));
  };

  const save = async () => {
    if (await act('save', () => ShopMailApi.save(mailKey, locale, draft), 'mails.saved')) {
      onChanged();
    }
  };

  /** First tap asks for confirmation, second tap resets. */
  const reset = async () => {
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    setConfirmReset(false);
    if (await act('reset', () => ShopMailApi.reset(mailKey, locale), 'mails.resetDone')) {
      onChanged();
    }
  };

  const sendTest = () =>
    act('test', () => ShopMailApi.test(mailKey, locale, draft, email.trim()), 'mails.testSent');

  return (
    <div className="flex flex-col gap-4 border-t border-border/50 pt-4">
      <div>
        <Button
          variant="outline"
          className="border-border/50"
          disabled={busy !== null}
          isLoading={busy === 'preview'}
          onClick={() => void showPreview()}
        >
          {t('mails.actions.preview')}
        </Button>
      </div>
      {preview && preview.draft === draft && <ShopMailPreview preview={preview.data} />}
      <div className="flex flex-col gap-2 sm:flex-row">
        <Input
          type="email"
          value={email}
          placeholder={t('mails.fields.email')}
          maxLength={200}
          className="h-10 rounded-md border-border/50"
          onChange={event => setEmail(event.target.value)}
        />
        <Button
          variant="outline"
          className="border-border/50"
          disabled={!email.trim() || busy !== null}
          isLoading={busy === 'test'}
          onClick={() => void sendTest()}
        >
          {t('mails.actions.test')}
        </Button>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button disabled={busy !== null} isLoading={busy === 'save'} onClick={() => void save()}>
          {t('mails.actions.save')}
        </Button>
        {customized && (
          <Button
            variant="ghost"
            className="text-muted-foreground"
            disabled={busy !== null}
            isLoading={busy === 'reset'}
            onClick={() => void reset()}
          >
            {confirmReset ? t('mails.actions.resetConfirm') : t('mails.actions.reset')}
          </Button>
        )}
      </div>
    </div>
  );
};
