import { AdminButton, AdminChoice, AdminNotice, AdminSection } from '@ui/admin-kit';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import type { IReportPause } from '../types';

const DAYS = ['1', '7', '30', 'open'] as const;

interface IReportPausePanelProps {
  pause: IReportPause | null;
  busy: string | null;
  /** `null` = open end. */
  onPause: (days: number | null) => void;
  onRelease: () => void;
}

/** Keeps the person out of meetings with strangers; the account itself keeps working. */
export const ReportPausePanel: React.FC<IReportPausePanelProps> = ({
  pause,
  busy,
  onPause,
  onRelease,
}) => {
  const { t, i18n } = useTranslation('admin-reports');
  const [days, setDays] = useState<string>('7');

  return (
    <AdminSection title={t('pause.title')} description={t('pause.text')}>
      {pause ? (
        <>
          <AdminNotice
            tone="warning"
            title={
              pause.until
                ? t('pause.until', {
                    date: new Date(pause.until).toLocaleString(i18n.language, {
                      dateStyle: 'medium',
                      timeStyle: 'short',
                    }),
                  })
                : t('pause.openEnd')
            }
            description={t(`pause.cause.${pause.cause}`)}
          />
          <AdminButton
            variant="outline"
            className="border-border/50"
            loading={busy === 'release'}
            disabled={busy !== null}
            onClick={onRelease}
          >
            {t('pause.release')}
          </AdminButton>
        </>
      ) : (
        <>
          <AdminChoice
            label={t('pause.duration')}
            value={days}
            onChange={setDays}
            disabled={busy !== null}
            options={DAYS.map(value => ({ value, label: t(`pause.d${value}`) }))}
          />
          <AdminButton
            variant="outline"
            className="border-border/50"
            loading={busy === 'pause'}
            disabled={busy !== null}
            onClick={() => onPause(days === 'open' ? null : Number(days))}
          >
            {t('pause.action')}
          </AdminButton>
        </>
      )}
    </AdminSection>
  );
};
