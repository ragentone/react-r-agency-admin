import { useStatsQuery } from '../../admin/stats/hooks/use.stats.query';
import { MailTemplateApi } from '../api';

/** All system mails in every language, loaded once when the templates tab opens. */
export const useMailTemplates = () =>
  useStatsQuery(
    () => MailTemplateApi.list(),
    result => result.mails,
    'mail-templates'
  );
