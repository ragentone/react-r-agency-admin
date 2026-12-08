import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { MailTemplateApi } from '../api';
import type { IJsxError, IJsxResult, IMailTemplateDetail } from '../types';

type LoadResult = Awaited<ReturnType<typeof MailTemplateApi.get>>;

/** State of one mail's editor: loads the mail, checks the JSX live while typing, saves or resets it. */
export const useMailTemplateEditor = (mailKey: string) => {
  const { t } = useTranslation('admin-mailer');
  const [detail, setDetail] = useState<IMailTemplateDetail | null>(null);
  const [jsx, setJsx] = useState('');
  const [errors, setErrors] = useState<IJsxError[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  /** Shows a loaded mail (current version), or the error. */
  const apply = (result: LoadResult) => {
    if (!result.success || !result.mail) return setError(t('templates.error'));
    setError(null);
    setErrors([]);
    setDetail(result.mail);
    setJsx(result.mail.jsx ?? '');
  };

  useEffect(() => {
    let cancelled = false;
    void MailTemplateApi.get(mailKey).then(result => {
      if (!cancelled) apply(result);
    });
    return () => {
      cancelled = true;
    };
    // `apply` only uses the setters; the key is the trigger.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mailKey]);

  /** Live check while typing: half a second after the last change. Nothing is saved. */
  useEffect(() => {
    if (!jsx.trim()) return;
    let cancelled = false;
    const timer = window.setTimeout(() => {
      void MailTemplateApi.checkJsx(mailKey, jsx).then(result => {
        if (!cancelled) setErrors(result.errors ?? []);
      });
    }, 500);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [mailKey, jsx]);

  /** Runs save or reset; problems of the JSX stay in the editor, success shows `message` and reloads the mail. */
  const run = async (action: () => Promise<IJsxResult>, message: string) => {
    setNotice(null);
    setBusy(true);
    const result = await action();
    setBusy(false);
    if (result.errors?.length) {
      setErrors(result.errors);
      return setError(t('code.invalid'));
    }
    if (!result.success) return setError(t('templates.error'));
    setError(null);
    setErrors([]);
    setNotice(message);
    apply(await MailTemplateApi.get(mailKey));
  };

  return {
    detail,
    jsx,
    errors,
    busy,
    error,
    notice,
    changeJsx: (value: string) => {
      setNotice(null);
      setJsx(value);
    },
    save: () => run(() => MailTemplateApi.saveJsx(mailKey, jsx), t('code.saved')),
    reset: () => run(() => MailTemplateApi.reset(mailKey), t('code.resetDone')),
    reload: () => MailTemplateApi.get(mailKey).then(apply),
  };
};
