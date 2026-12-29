import React from 'react';

import { ICON_SETS } from '../../icons';

/** Translated text of a value with its icon (`none` and unknown values: text only). */
export const optionLabel = (
  set: keyof typeof ICON_SETS,
  value: string,
  text: string
): React.ReactNode => {
  const Icon = (ICON_SETS[set] as Record<string, React.ElementType>)[value];
  return (
    <span className="flex items-center gap-2">
      {Icon && <Icon aria-hidden className="size-4 shrink-0" />}
      {text}
    </span>
  );
};
