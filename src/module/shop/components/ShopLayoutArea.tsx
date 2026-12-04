import { Button } from '@ui/shad-cn/components/button.tsx';
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from '@ui/shad-cn/components/empty.tsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { AdminPage } from '../../admin/ui/AdminPage';
import { AdminPanel } from '../../admin/ui/AdminPanel';
import { templateBlocks } from '../block.defaults';
import { SHOP_BLOCK_LIMITS } from '../block.types';
import { useBlockActions } from '../hooks/use.block.actions';
import { useShopLayout } from '../hooks/use.shop.layout';
import { ShopBlockDrawer } from './ShopBlockDrawer';
import { ShopBlockRow } from './ShopBlockRow';
import { ShopBlockTypeDrawer } from './ShopBlockTypeDrawer';
import { ShopLayoutBar } from './ShopLayoutBar';
import { ShopLoadState } from './ShopLoadState';
import { ShopSmartBar } from './ShopSmartBar';

/** `categoryId` null = start page. */
export const ShopLayoutArea: React.FC<{ categoryId: string | null }> = ({ categoryId }) => {
  const { t } = useTranslation('shop');
  const admin = useShopLayout(categoryId);
  const actions = useBlockActions(admin);
  const blocks = admin.layout?.blocks;
  const category = admin.categories.find(item => item.id === categoryId);
  const full = (blocks?.length ?? 0) >= SHOP_BLOCK_LIMITS.blocks;

  return (
    <AdminPage slot="admin-shop-home">
      {blocks && (
        <ShopSmartBar
          info={[
            category?.name,
            t('home.count_blocks', {
              count: blocks.filter(block => block.type !== 'listing').length,
            }),
          ]
            .filter(Boolean)
            .join(' · ')}
          action={t('home.add')}
          disabled={full || admin.saving}
          onAction={() => actions.setPicking(true)}
        />
      )}
      <AdminPanel flush={true}>
        {!blocks && <ShopLoadState error={admin.error} onRetry={admin.retry} />}
        {blocks?.length === 0 && (
          <Empty className="border-0">
            <EmptyHeader>
              <EmptyTitle>{t('home.emptyTitle')}</EmptyTitle>
              <EmptyDescription>{t('home.emptyText')}</EmptyDescription>
            </EmptyHeader>
            <Button
              variant="outline"
              size="xl"
              disabled={admin.saving}
              onClick={() =>
                void admin.change(
                  templateBlocks(
                    type => t(`home.template.${type}`),
                    ['one', 'two', 'three'].map(step => ({
                      title: t(`home.template.step.${step}.title`),
                      text: t(`home.template.step.${step}.text`),
                    }))
                  )
                )
              }
            >
              {t('home.useTemplate')}
            </Button>
          </Empty>
        )}
        {blocks?.map((block, index) => (
          <ShopBlockRow
            key={block.id}
            block={block}
            first={index === 0}
            last={index === blocks.length - 1}
            full={full}
            disabled={admin.saving}
            onEdit={() => actions.open(block)}
            onAction={action => actions.run(index, action)}
          />
        ))}
      </AdminPanel>
      <ShopLayoutBar admin={admin} />
      <ShopBlockTypeDrawer
        open={actions.picking}
        onOpenChange={actions.setPicking}
        onPick={actions.add}
      />
      {actions.edit && (
        <ShopBlockDrawer
          key={actions.edit.key}
          admin={admin}
          block={actions.edit.block}
          open={actions.edit.open}
          onOpenChange={actions.setOpen}
        />
      )}
    </AdminPage>
  );
};
