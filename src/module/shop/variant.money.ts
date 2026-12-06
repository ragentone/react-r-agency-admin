/** Cents → text for the form ("12,50"); null → empty (article price / unlimited). */
export const centsToText = (cents: number | null): string =>
  cents === null ? '' : (cents / 100).toFixed(2).replace('.', ',');

/** Form text → cents. '' → null. Invalid text → 'invalid'. */
export const textToCents = (text: string): number | null | 'invalid' => {
  const value = text.trim().replace(',', '.');
  if (!value) return null;
  if (!/^\d+(\.\d{1,2})?$/.test(value)) return 'invalid';
  return Math.round(Number(value) * 100);
};
