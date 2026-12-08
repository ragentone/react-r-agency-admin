import { useStatsQuery } from '../../admin/stats/hooks/use.stats.query';
import { MailSettingsApi } from '../settings.api';

/** The mail settings, loaded when the configuration tab opens. */
export const useMailSettings = () =>
  useStatsQuery(
    () => MailSettingsApi.get(),
    result => result.settings,
    'mail-settings'
  );
