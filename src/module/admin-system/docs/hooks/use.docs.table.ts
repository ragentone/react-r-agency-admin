import { useMemo, useState } from 'react';

import type { IAdminDoc } from '../types';

export type DocSortKey = 'title' | 'file' | 'created' | 'updated';

export interface IDocSort {
  key: DocSortKey;
  desc: boolean;
}

const valueOf = (doc: IAdminDoc, key: DocSortKey): string =>
  ({
    title: doc.title,
    file: doc.slug,
    created: doc.createdAt ?? '',
    updated: doc.updatedAt ?? '',
  })[key];

/** Search (title, file name, content) and sorting of the docs table. */
export const useDocsTable = (docs: IAdminDoc[]) => {
  const [filter, setFilter] = useState('');
  const [sort, setSort] = useState<IDocSort>({ key: 'title', desc: false });

  const rows = useMemo(() => {
    const needle = filter.trim().toLocaleLowerCase();
    const hits = needle
      ? docs.filter(doc =>
          `${doc.title}\n${doc.slug}.md\n${doc.content}`.toLocaleLowerCase().includes(needle)
        )
      : docs;
    const direction = sort.desc ? -1 : 1;
    return [...hits].sort(
      (a, b) => direction * valueOf(a, sort.key).localeCompare(valueOf(b, sort.key), 'de')
    );
  }, [docs, filter, sort]);

  /** Same column again flips the direction, a new column starts A–Z. */
  const toggleSort = (key: DocSortKey) =>
    setSort(current => ({ key, desc: current.key === key && !current.desc }));

  return { rows, filter, setFilter, sort, toggleSort };
};
