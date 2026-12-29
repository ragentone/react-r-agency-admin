/** Today as `YYYY-MM-DD` in local time. */
const today = (): string => new Date().toLocaleDateString('sv-SE');

export const isOverdue = (dueDate: string, status: string): boolean =>
  Boolean(dueDate) && status !== 'done' && dueDate < today();

/** Short day and month, without a time zone shift. */
export const formatDue = (dueDate: string, locale: string): string =>
  new Date(`${dueDate}T12:00:00`).toLocaleDateString(locale, { day: '2-digit', month: 'short' });
