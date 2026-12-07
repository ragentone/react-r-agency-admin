export type IDeliveryUnit = 'day' | 'week' | 'month';

/** Form state of the processing time: a range of days, weeks or months, or a fixed date. */
export interface IDeliveryDraft {
  mode: 'range' | 'date';
  from: string;
  to: string;
  unit: IDeliveryUnit;
  date: string;
}

const EMPTY: IDeliveryDraft = { mode: 'range', from: '', to: '', unit: 'day', date: '' };

/** Reads the stored JSON. Anything else (old free text) starts empty. */
export const draftOf = (value: string): IDeliveryDraft => {
  try {
    const data = JSON.parse(value) as { date?: string; unit?: IDeliveryUnit; from?: number; to?: number } | null;
    if (data?.date) return { ...EMPTY, mode: 'date', date: data.date };
    if (data?.unit) {
      return { ...EMPTY, unit: data.unit, from: String(data.from ?? ''), to: String(data.to ?? data.from ?? '') };
    }
  } catch {
    // old free text: start empty
  }
  return EMPTY;
};

/** Stored form: JSON, or '' while the entry is incomplete. */
export const valueOf = ({ mode, from, to, unit, date }: IDeliveryDraft): string => {
  if (mode === 'date') return date ? JSON.stringify({ date }) : '';
  if (from === '') return '';
  return JSON.stringify({ unit, from: Number(from), to: Number(to || from) });
};
