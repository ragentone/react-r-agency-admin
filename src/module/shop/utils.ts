/** Preview of the next number – same format as the runtime (`ART-0001`, `AN-2026-0001`). */
export const formatShopNumber = (range: {
  prefix: string;
  digits: number;
  withYear: boolean;
  next: number;
}): string => {
  const year = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Europe/Berlin',
    year: 'numeric',
  }).format(new Date());
  const counter = String(range.next).padStart(range.digits, '0');
  return [range.prefix, range.withYear ? year : null, counter].filter(Boolean).join('-');
};
