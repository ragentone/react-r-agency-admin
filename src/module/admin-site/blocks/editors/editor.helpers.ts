import { type ISitePageBlockDataMap, type SitePageBlockType } from '../types';

export type EditorProps<T extends SitePageBlockType> = {
  data: ISitePageBlockDataMap[T];
  onChange: (data: ISitePageBlockDataMap[T]) => void;
  disabled?: boolean;
};

/** `set('title')(value)` → new data object. */
export const fieldSetter = <T extends object>(data: T, onChange: (data: T) => void) =>
  function set<K extends keyof T>(key: K) {
    return (value: T[K]) => onChange({ ...data, [key]: value });
  };
