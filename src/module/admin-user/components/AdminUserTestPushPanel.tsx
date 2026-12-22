import type { IAdminUser } from '@module/admin-user/types';
import { AdminButton, AdminInput } from '@ui/admin-kit';
import { Bell } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { type ITestPushResult, useAdminUserTestPush } from '../hooks/use.admin.user.test.push';

/** Test notification to all devices of one user, with what arrived where. */
export const AdminUserTestPushPanel: React.FC<{ user: IAdminUser }> = ({ user }) => {
  const { t } = useTranslation('admin-user');
  const { sending, send } = useAdminUserTestPush();
  const [message, setMessage] = useState(() => t('users.testPush.message'));
  const [result, setResult] = useState<ITestPushResult | string | null>(null);

  const disabled = sending || !message.trim();

  const submit = async () => {
    if (disabled) return;
    setResult(null);
    setResult(await send(user.id, message.trim()));
  };

  // No own <form>: the drawer already is one, and forms must not be nested.
  return (
    <div className="flex flex-col gap-3 border-t border-border/50 pt-4">
      <AdminInput
        label={t('users.testPush.title')}
        value={message}
        maxLength={200}
        enterKeyHint="send"
        onChange={event => setMessage(event.target.value)}
        onKeyDown={event => {
          if (event.key !== 'Enter') return;
          event.preventDefault();
          void submit();
        }}
      />
      <AdminButton
        type="button"
        onClick={() => void submit()}
        variant="outline"
        fullWidth
        disabled={disabled}
        icon={<Bell className="size-4" aria-hidden="true" />}
      >
        {t('users.testPush.action')}
      </AdminButton>
      <div className="text-caption text-muted-foreground" role="status">
        {typeof result === 'string' && <p className="text-destructive">{t(result)}</p>}
        {result && typeof result !== 'string' && (
          <>
            <p>{t('users.testPush.sent', { app: result.app, web: result.web })}</p>
            {result.reason && <p>{t(`users.testPush.reason.${result.reason}`)}</p>}
          </>
        )}
      </div>
    </div>
  );
};
