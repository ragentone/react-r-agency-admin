import {
  AdminCopyValue,
  AdminKeyValue,
  AdminKpi,
  AdminPanel,
  AdminStatusBadge,
  type AdminTone,
} from '@ui/admin-kit';
import { Inbox, Users } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

const TONES: AdminTone[] = ['success', 'warning', 'error', 'info', 'default'];

/** Status pills, key-value rows, copy values, key figures and the panel itself. */
export const KitDisplayDemo: React.FC = () => {
  const { t } = useTranslation('admin-kit');
  return (
    <div className="flex flex-col gap-4 md:gap-6">
      <AdminPanel title={t('display.status')}>
        <div className="flex flex-wrap gap-2">
          {TONES.map(tone => (
            <AdminStatusBadge key={tone} tone={tone} label={t(`display.tone.${tone}`)} />
          ))}
        </div>
      </AdminPanel>

      <AdminPanel title={t('display.kpi')}>
        <div className="grid gap-3 sm:grid-cols-2">
          <AdminKpi
            icon={<Inbox />}
            label={t('display.requests')}
            value="128"
            change={12.4}
            spark={[3, 5, 4, 8, 7, 11, 9, 14]}
          />
          <AdminKpi
            icon={<Users />}
            label={t('display.customers')}
            value="42"
            change={-3}
            hint={t('display.hint')}
          />
        </div>
      </AdminPanel>

      <AdminPanel title={t('display.keyValue')} description={t('display.keyValueHint')}>
        <AdminKeyValue
          items={[
            {
              label: t('list.email'),
              value: <AdminCopyValue kind="email" value="anna@example.com" />,
            },
            {
              label: t('display.phone'),
              value: <AdminCopyValue kind="phone" value="+49 170 1234567" />,
            },
            { label: t('display.number'), value: <AdminCopyValue value="K-2026-0042" /> },
            { label: t('display.empty'), value: <AdminCopyValue value="" /> },
          ]}
        />
      </AdminPanel>
    </div>
  );
};
