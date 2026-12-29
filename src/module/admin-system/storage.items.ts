import type { IBarListItem } from '@ui/patterns/chart/BarList';
import type { TFunction } from 'i18next';

import type { ISystemStorage } from './types';

/** Rows of "what takes up space": own data, known server folders, the rest (biggest first). */
export const storageItems = (
  { disk, parts, folders }: ISystemStorage,
  t: TFunction<'admin-system'>,
  share: (bytes: number) => string
): IBarListItem[] => {
  const sizes: Array<[string, number]> = [
    // `static/` contains the uploads (older runtime: uploads only).
    parts.static === undefined ? ['uploads', parts.uploads] : ['static', parts.static],
    ['public', parts.public ?? 0],
    ['tmp', parts.tmp ?? 0],
    ['backups', parts.backups],
    ['logs', parts.logs],
    ...Object.entries(folders?.categories ?? {}),
  ];
  const known = sizes.reduce((sum, [, bytes]) => sum + bytes, parts.binlogs ?? 0);
  sizes.push(['other', Math.max(0, disk.used - known)]);

  return [
    ...sizes.map(([key, value]) => ({
      key,
      label:
        key === 'static'
          ? t('system.storage.static', { uploads: share(parts.uploads) })
          : t(`system.storage.${key}`),
      value,
      display: share(value),
    })),
    {
      key: 'binlogs',
      label: t('system.storage.binlogs'),
      value: parts.binlogs ?? 0,
      display: parts.binlogs === null ? t('system.storage.binlogsOff') : share(parts.binlogs),
    },
  ].sort((a, b) => b.value - a.value);
};
