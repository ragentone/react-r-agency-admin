import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { RoutePage } from '@router/components';
import { ADMIN_SCROLL, AdminPage, AdminTabsPage } from '@ui/admin-kit';
import { ListTodo, Ticket } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { AdminNoAccess } from '../../admin/components/AdminNoAccess';
import { PlanArea } from '../components/plan/PlanArea';
import { TicketsArea } from '../components/tickets/TicketsArea';
import { ADMIN_PLANNING_ROLES } from '../const';

/** From `md` the page stands still: the active tab fills it and scrolls itself. */
const FILL =
  'md:min-h-0 md:flex-1 md:[&>[role=tabpanel][data-state=active]]:flex md:[&>[role=tabpanel][data-state=active]]:min-h-0 md:[&>[role=tabpanel][data-state=active]]:flex-1 md:[&>[role=tabpanel][data-state=active]]:flex-col md:[&>[role=tabpanel][data-state=active]]:overflow-y-auto';

/** `/admin/plan`: tickets (board, list) and the planning (own chunk). */
export const PageAdminPlanning: React.FC = () => {
  const { t } = useTranslation('admin-planning');
  return (
    <RoutePage width="100%" scrollable={false} classes={{ scroll: ADMIN_SCROLL }}>
      <RoleGate roles={ADMIN_PLANNING_ROLES} fallback={<AdminNoAccess />}>
        <AdminPage
          title={t('title')}
          description={t('subtitle')}
          width="wide"
          className="md:h-full md:min-h-0 md:pb-4"
        >
          <AdminTabsPage
            className={FILL}
            label={t('title')}
            storageKey="admin-planning.tab"
            panel={false}
            tabs={[
              {
                value: 'tickets',
                label: t('tabs.tickets'),
                icon: Ticket,
                content: <TicketsArea />,
              },
              { value: 'plan', label: t('tabs.plan'), icon: ListTodo, content: <PlanArea /> },
            ]}
          />
        </AdminPage>
      </RoleGate>
    </RoutePage>
  );
};
