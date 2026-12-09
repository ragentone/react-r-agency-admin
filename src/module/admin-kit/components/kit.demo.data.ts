export type KitStatus = 'active' | 'pending' | 'blocked';

export interface IKitRow {
  id: string;
  name: string;
  email: string;
  status: KitStatus;
  requests: number;
  note: string;
}

const NAMES = [
  'Anna Weber',
  'Ben Fischer',
  'Clara Meyer',
  'David Koch',
  'Eva Richter',
  'Felix Wolf',
];
const STATUS: KitStatus[] = ['active', 'pending', 'blocked'];

/** 37 sample rows: enough for three pages at the smallest page size. */
export const KIT_ROWS: IKitRow[] = Array.from({ length: 37 }, (_, index) => {
  const name = `${NAMES[index % NAMES.length]} ${index + 1}`;
  return {
    id: String(index + 1),
    name,
    email: `${name.toLowerCase().replace(/\s+/g, '.')}@example.com`,
    status: STATUS[index % STATUS.length],
    requests: (index * 7) % 23,
    note: '',
  };
});

export const KIT_SELECT_OPTIONS = [
  { value: 'de', label: 'Deutschland' },
  { value: 'at', label: 'Österreich' },
  { value: 'ch', label: 'Schweiz' },
  { value: 'fr', label: 'Frankreich' },
  { value: 'it', label: 'Italien' },
  { value: 'pl', label: 'Polen' },
];
