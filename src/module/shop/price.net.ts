import { parseMoney } from './item.form';

const text = (cents: number) => (cents / 100).toFixed(2).replace('.', ',');

/** Net text for a gross price text, for display only: the form keeps the gross price. */
export const grossToNet = (gross: string, rate: number): string => {
  const cents = parseMoney(gross);
  return cents ? text(Math.round((cents * 10000) / (10000 + rate))) : gross;
};

/** Gross text for a typed net price; null while the text is not a number yet. */
export const netToGross = (net: string, rate: number): string | null => {
  const cents = parseMoney(net);
  if (cents === undefined) return null;
  return cents === null ? '' : text(Math.round((cents * (10000 + rate)) / 10000));
};
