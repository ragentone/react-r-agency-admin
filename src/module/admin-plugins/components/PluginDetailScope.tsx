import { AdminButton } from '@ui/admin-kit';
import { Item, ItemContent, ItemDescription, ItemTitle } from '@ui/shad-cn/components/item.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import type { PluginDetail } from '../hooks/use-plugin-detail';
import type { IPluginListItem, PluginScope } from '../types';
import { PluginScopeCheckboxes } from './PluginScopeCheckboxes';

interface IPluginDetailScopeProps {
  plugin: IPluginListItem;
  detail: PluginDetail;
}

/** Where the plugin runs, edited inline in the general tab. Save appears only when changed. */
export const PluginDetailScope: React.FC<IPluginDetailScopeProps> = ({ plugin, detail }) => {
  const { t } = useTranslation('admin-plugins');
  const stored = plugin.scope;
  const [scope, setScope] = useState<PluginScope[]>(stored);
  const [synced, setSynced] = useState(stored);
  // Reset to the stored scope whenever the plugin record changes (e.g. after a save or reload).
  if (synced !== stored) {
    setSynced(stored);
    setScope(stored);
  }

  const locked = plugin.scopeProtected === true;
  const changed =
    scope.length > 0 &&
    (scope.length !== stored.length || scope.some(item => !stored.includes(item)));

  const save = () => {
    if (!changed) return;
    void detail.changeScope(scope);
  };

  return (
    <Item variant="outline" size="sm" className="flex-col items-stretch gap-3">
      <ItemContent>
        <ItemTitle>{t('plugins.scope.title')}</ItemTitle>
        <ItemDescription>{t('plugins.create.scope.hint')}</ItemDescription>
        {locked && <ItemDescription>{t('plugins.scope.locked')}</ItemDescription>}
      </ItemContent>
      <PluginScopeCheckboxes value={scope} onChange={setScope} disabled={detail.busy || locked} />
      {changed && (
        <div className="flex justify-end">
          <AdminButton size="sm" disabled={detail.busy} onClick={save}>
            {detail.busy ? t('plugins.scope.busy') : t('plugins.scope.submit')}
          </AdminButton>
        </div>
      )}
    </Item>
  );
};
