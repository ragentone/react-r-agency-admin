/**
 * Digits plus one decimal separator (, or .), at most two decimals. Letters and signs are dropped;
 * with several separators the last one is the decimal separator.
 */
export const sanitizePrice = (raw: string): string => {
  const cleaned = raw.replace(/[^0-9.,]/g, '');
  const last = Math.max(cleaned.lastIndexOf('.'), cleaned.lastIndexOf(','));
  if (last === -1) return cleaned;
  const whole = cleaned.slice(0, last).replace(/[.,]/g, '');
  const decimals = cleaned
    .slice(last + 1)
    .replace(/[.,]/g, '')
    .slice(0, 2);
  return `${whole}${cleaned[last]}${decimals}`;
};

/** Whole numbers only (stock, counts). */
export const sanitizeDigits = (raw: string): string => raw.replace(/\D/g, '');

/** Stored form value: plain, two decimals, comma ("1234,50"). Empty stays empty. */
export const normalizePrice = (raw: string): string => {
  const clean = sanitizePrice(raw).replace(',', '.');
  if (!clean || clean === '.') return '';
  const value = Number(clean.endsWith('.') ? `${clean}0` : clean);
  return Number.isFinite(value) ? value.toFixed(2).replace('.', ',') : '';
};

/** Display while the field is left: grouped with two decimals in the admin language ("1.234,50"). */
export const showPrice = (stored: string, language: string): string => {
  if (!stored) return '';
  const value = Number(stored.replace(',', '.'));
  if (!Number.isFinite(value)) return stored;
  return new Intl.NumberFormat(language, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
};
