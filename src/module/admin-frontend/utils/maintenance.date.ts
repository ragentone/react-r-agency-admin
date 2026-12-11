const pad = (value: number) => String(value).padStart(2, '0');

/** ISO string -> value of `<input type="datetime-local">` (local time), '' without a date. */
export const isoToLocalInput = (iso: string | null): string => {
  const date = iso ? new Date(iso) : null;
  if (!date || Number.isNaN(date.getTime())) return '';
  const day = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  return `${day}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
};

/** Value of `<input type="datetime-local">` (local time) -> ISO string, null when empty or invalid. */
export const localInputToIso = (value: string): string | null => {
  const date = value ? new Date(value) : null;
  return date && !Number.isNaN(date.getTime()) ? date.toISOString() : null;
};
