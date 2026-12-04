import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components/AdminNoAccess';
import { RoutePage } from '@router/components';
import { Link, useParams } from '@tanstack/react-router';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { ChevronLeft } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { ADMIN_SCROLL, ADMIN_WIDTH } from '../../admin/ui/AdminPage';
import { ShopLayoutArea } from '../components/ShopLayoutArea';
import { ADMIN_SHOP_CATEGORIES_ROUTE, SHOP_ADMIN_ROLES } from '../const';

/** `/admin/shop/layout/<categoryId>`: blocks of one category page. */
export const PageAdminShopCategoryPage: React.FC = () => {
  const { t } = useTranslation('shop');
  const { categoryId } = useParams({ strict: false }) as { categoryId?: string };
  return (
    <RoutePage
      width={ADMIN_WIDTH.narrow}
      scrollable={true}
      classes={{ scroll: ADMIN_SCROLL }}
      header={{ title: t('home.categoryTitle'), description: t('home.categorySubtitle') }}
    >
      <RoleGate roles={SHOP_ADMIN_ROLES} fallback={<AdminNoAccess />}>
        <Button asChild variant="ghost" className="min-h-11 self-start">
          <Link to={ADMIN_SHOP_CATEGORIES_ROUTE}>
            <ChevronLeft className="size-4" />
            {t('home.back')}
          </Link>
        </Button>
        {categoryId && <ShopLayoutArea key={categoryId} categoryId={categoryId} />}
      </RoleGate>
    </RoutePage>
  );
};
