import { useNavigate } from '@tanstack/react-router';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { Plus } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { AdminPage } from '../../admin/ui/AdminPage';
import { adminShopFlowPath } from '../const';
import { useShopFlows } from '../hooks/use.shop.flows';
import { ShopFlowTable } from './ShopFlowTable';

/** Flow list with the button for a new flow. */
export const ShopFlowArea: React.FC = () => {
  const { t } = useTranslation('shop');
  const navigate = useNavigate();
  const { rows, error, reload } = useShopFlows();
  return (
    <AdminPage slot="admin-shop-flows">
      <div className="flex">
        <Button variant="outline" className="border-border/50" onClick={() => void navigate({ to: adminShopFlowPath('new') })}>
          <Plus className="size-4" />
          {t('flows.new')}
        </Button>
      </div>
      <ShopFlowTable rows={rows} error={error} reload={reload} />
    </AdminPage>
  );
};
