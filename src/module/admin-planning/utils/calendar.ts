import { de, enUS, ru } from 'date-fns/locale';

const DATE_LOCALES = { de, en: enUS, ru };

/** Month and weekday names for the calendar in the app language. */
export const calendarLocale = (language: string) => {
  const names = (count: number, pick: (i: number) => Date, options: Intl.DateTimeFormatOptions) =>
    Array.from({ length: count }, (_, i) => pick(i).toLocaleDateString(language, options));
  const month = (i: number) => new Date(2026, i, 1);
  // 2026-02-01 is a Sunday, the calendar expects Sunday first.
  const day = (i: number) => new Date(2026, 1, 1 + i);
  const short = language.slice(0, 2) as keyof typeof DATE_LOCALES;
  return {
    locale: DATE_LOCALES[short] ?? enUS,
    weekStartsOn: short === 'en' ? (0 as const) : (1 as const),
    strings: {
      months: names(12, month, { month: 'long' }),
      monthsShort: names(12, month, { month: 'short' }),
      weekdays: names(7, day, { weekday: 'long' }),
      weekdaysShort: names(7, day, { weekday: 'short' }),
    },
  };
};
