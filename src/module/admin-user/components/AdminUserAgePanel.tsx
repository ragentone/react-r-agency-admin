import { AdminButton, AdminConfirm, AdminNotice } from '@ui/admin-kit';
import { parse } from 'graphql';
import { getMeshClient } from 'r-agency-mesh-client-v1/release';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

const InfoQuery = parse(`query AdminUserAgeInfo($userId: ID!) {
  adminUserAgeInfo(userId: $userId) { success state birthday minorUntil }
}`);
const ConfirmMutation = parse(`mutation AdminUserAgeConfirm($userId: ID!) {
  adminUserAgeConfirm(userId: $userId) { success error }
}`);

interface IAgeInfo {
  success?: boolean;
  state?: 'ok' | 'locked' | 'minor' | null;
  birthday?: string | null;
  minorUntil?: string | null;
}

/**
 * Why somebody counts as under 18: by the birthday of now, or by an earlier one (then an admin can
 * confirm the new one). Nothing is shown for adults and without a birthday.
 */
export const AdminUserAgePanel: React.FC<{ userId: string }> = ({ userId }) => {
  const { t, i18n } = useTranslation('admin-user');
  const [info, setInfo] = useState<IAgeInfo | null>(null);
  const [ask, setAsk] = useState(false);

  useEffect(() => {
    let cancelled = false;
    getMeshClient()
      .graphql()
      .query({ query: InfoQuery as never, variables: { userId }, fetchPolicy: 'no-cache' })
      .then(result => {
        const { data } = result as { data?: { adminUserAgeInfo?: IAgeInfo | null } };
        if (!cancelled) setInfo(data?.adminUserAgeInfo ?? null);
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [userId]);

  if (info?.state !== 'locked' && info?.state !== 'minor') return null;
  const locked = info.state === 'locked';
  const date = (value?: string | null) =>
    value ? new Date(value).toLocaleDateString(i18n.language, { dateStyle: 'medium' }) : '';

  const confirm = async () => {
    const result = (await getMeshClient()
      .graphql()
      .mutate({ mutation: ConfirmMutation as never, variables: { userId } })
      .catch(() => null)) as { data?: { adminUserAgeConfirm?: { success?: boolean } } } | null;
    if (!result?.data?.adminUserAgeConfirm?.success) {
      toast.error(t('age.failed'));
      return;
    }
    setInfo(null);
    toast.success(t('age.done'));
  };

  return (
    <>
      <AdminNotice
        tone="warning"
        title={t(locked ? 'age.title' : 'age.minorTitle')}
        description={t(locked ? 'age.text' : 'age.minorText', {
          birthday: date(info.birthday),
          until: date(info.minorUntil),
        })}
        action={
          locked && (
            <AdminButton
              variant="outline"
              className="mt-2 border-border/50"
              onClick={() => setAsk(true)}
            >
              {t('age.confirm')}
            </AdminButton>
          )
        }
      />
      <AdminConfirm
        open={ask}
        onOpenChange={setAsk}
        title={t('age.askTitle')}
        description={t('age.askText')}
        confirmLabel={t('age.confirm')}
        onConfirm={confirm}
      />
    </>
  );
};
