import { AdminButton, AdminEmpty, AdminListRow, AdminPanel, AdminStatusBadge } from '@ui/admin-kit';
import { RefreshCw, Waypoints } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { ITurnServerState, ITurnStatus } from '../types';

interface ITurnServersProps {
  status: ITurnStatus;
  refreshing: boolean;
  onReload: () => void;
}

/** Every server with its state, checked from the runtime. */
export const TurnServers: React.FC<ITurnServersProps> = ({ status, refreshing, onReload }) => {
  const { t, i18n } = useTranslation('admin-turn');
  const time = new Date(status.checkedAt).toLocaleTimeString(i18n.language);
  const text = (server: ITurnServerState) =>
    server.ok
      ? t('servers.ms', { ms: server.ms ?? 0 })
      : `${t(`errors.${server.error}`)}${server.code ? ` (${server.code})` : ''}`;

  return (
    <AdminPanel
      title={t('servers.title')}
      description={t('servers.checked', { time })}
      flush
      action={
        <AdminButton
          variant="ghost"
          size="icon-lg"
          aria-label={t('servers.reload')}
          title={t('servers.reload')}
          loading={refreshing}
          icon={refreshing ? undefined : <RefreshCw className="size-5" />}
          onClick={onReload}
        />
      }
    >
      {status.servers.length === 0 && (
        <AdminEmpty icon={<Waypoints />} title={t('servers.empty')} />
      )}
      {status.servers.map(server => (
        <AdminListRow
          key={server.url}
          title={`${server.host}:${server.port}`}
          meta={`${server.scheme.slice(0, 4).toUpperCase()} · ${
            server.secure ? 'TLS' : server.transport.toUpperCase()
          }`}
          end={<AdminStatusBadge tone={server.ok ? 'success' : 'error'} label={text(server)} />}
        />
      ))}
    </AdminPanel>
  );
};
