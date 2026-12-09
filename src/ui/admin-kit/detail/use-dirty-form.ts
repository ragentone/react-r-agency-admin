import { useCallback, useState } from 'react';

/**
 * Draft over a loaded record: `values` is the record with the edits on top, `dirty` says whether
 * anything differs. `values` is `null` until the record has loaded. Remount (`key`) per record.
 */
export const useDirtyForm = <T extends object>(original: T | null) => {
  const [draft, setDraft] = useState<Partial<T>>({});

  const values = original ? { ...original, ...draft } : null;
  const dirty =
    !!original && (Object.keys(draft) as (keyof T)[]).some(key => draft[key] !== original[key]);

  const set = useCallback(
    (patch: Partial<T>) => setDraft(previous => ({ ...previous, ...patch })),
    []
  );
  const reset = useCallback(() => setDraft({}), []);

  return { values, dirty, set, reset };
};
