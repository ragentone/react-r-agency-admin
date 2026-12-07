import { Button } from '@ui/shad-cn/components/button.tsx';
import { useTranslation } from 'react-i18next';

import type { IPlaceholderMenu } from './flow.placeholder';

/** Placeholder list under the `{` the user typed. Clicks keep the editor focused. */
export const ShopPlaceholderMenu = ({
  menu,
  onPick,
}: {
  menu: IPlaceholderMenu | null;
  onPick: (name: string) => void;
}) => {
  const { t } = useTranslation('shop');
  if (!menu) return null;
  return (
    <div
      role="listbox"
      aria-label={t('flows.placeholders')}
      style={{ left: menu.x, top: menu.y + 4 }}
      className="fixed z-50 flex w-60 flex-col gap-0.5 rounded-md border border-border/50 bg-popover p-1 shadow-md"
    >
      {menu.options.map((name, index) => (
        <Button
          key={name}
          type="button"
          role="option"
          aria-selected={index === menu.index}
          variant="ghost"
          size="sm"
          onMouseDown={event => event.preventDefault()}
          onClick={() => onPick(name)}
          className="h-auto justify-start gap-2 py-1.5 text-left aria-selected:bg-accent"
        >
          <span className="font-mono">{`{${name}}`}</span>
          <span className="truncate text-muted-foreground">{t(`flows.placeholderHints.${name}`)}</span>
        </Button>
      ))}
    </div>
  );
};
