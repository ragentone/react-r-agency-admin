import type { IDebugReport } from '../types';

const AREAS: Record<string, string> = { frontend: 'web', admin: 'admin', app: 'app' };

/** Report texts come from clients: always escaped. */
const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const paragraphs = (text: string) =>
  text
    .split('\n')
    .map(line => `<p>${escape(line)}</p>`)
    .join('');

/** Values for `adminDevTicketCreate`; the runtime keeps at most 5000 visible characters. */
export const ticketFromReport = (report: IDebugReport) => ({
  title: (report.message || report.tag || report.id).replace(/\s+/g, ' ').slice(0, 200),
  kind: 'bug',
  priority: report.level === 'error' ? 'high' : 'normal',
  area: AREAS[report.source] ?? '',
  description: [
    paragraphs(`${report.tag} · ${report.level} · ${report.source}`),
    paragraphs(report.message.slice(0, 1000)),
    paragraphs(report.error.slice(0, 2500)),
    paragraphs(`${report.reportedAt} · ${report.deviceId} · ${report.id}`),
  ].join(''),
});
