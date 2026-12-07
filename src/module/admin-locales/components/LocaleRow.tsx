import { Badge } from '@ui/shad-cn/components/badge.tsx';
import { Switch } from '@ui/shad-cn/components/switch.tsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { ILocaleItem } from '../types';

/** One language: name, code, base marker and the switch to turn it on or off. */
export const LocaleRow: React.FC<{
  locale: ILocaleItem;
  busy: boolean;
  onToggle: (active: boolean) => void;
}> = ({ locale, busy, onToggle }) => {
  const { t } = useTranslation('admin-locales');
  return (
    <div className="flex items-center gap-4 rounded-xl border border-border/50 bg-background p-4">
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-body font-bold">{locale.name}</span>
          <span className="font-mono text-caption text-muted-foreground">{locale.code}</span>
          {locale.isBase && (
            <Badge variant="outline" className="border-border/50">
              {t('base')}
            </Badge>
          )}
        </div>
        {locale.isBase && (
          <span className="text-caption text-muted-foreground">{t('baseHint')}</span>
        )}
      </div>
      <Switch
        checked={locale.active}
        disabled={busy || locale.isBase}
        aria-label={t(locale.active ? 'active' : 'inactive')}
        onCheckedChange={onToggle}
      />
    </div>
  );
};
