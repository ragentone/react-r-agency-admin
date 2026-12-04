import { Button } from '@ui/shad-cn/components/button.tsx';
import { GripVertical } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { CategoryDrag } from '../hooks/use.category.drag';

/** Drag handle. Keyboard users sort with the "…" menu, so it is not in the tab order. */
export const ShopCategoryGrip: React.FC<{
  id: string;
  name: string;
  disabled: boolean;
  drag: CategoryDrag;
}> = ({ id, name, disabled, drag }) => {
  const { t } = useTranslation('shop');
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-lg"
      tabIndex={-1}
      disabled={disabled}
      clickEffect={false}
      className="shrink-0 cursor-grab touch-none rounded-full text-muted-foreground select-none active:cursor-grabbing"
      aria-label={t('categories.drag', { name })}
      {...(disabled ? {} : drag.handle(id))}
    >
      <GripVertical className="size-4" />
    </Button>
  );
};
