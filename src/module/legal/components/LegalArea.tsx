import { Badge } from '@ui/shad-cn/components/badge.tsx';
import { Button } from '@ui/shad-cn/components/button.tsx';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@ui/shad-cn/components/empty.tsx';
import { ChevronRight, FileText, Plus } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { AdminPage } from '../../admin/ui/AdminPage';
import { AdminPanel } from '../../admin/ui/AdminPanel';
import { useLegalPages } from '../use.legal.pages';
import { LegalPageDrawer } from './LegalPageDrawer';
import { NewLegalPageDrawer } from './NewLegalPageDrawer';

/** Legal pages: a list by name, a new-page dialog and the editor. */
export const LegalArea: React.FC = () => {
  const { t } = useTranslation('legal');
  const admin = useLegalPages();
  const [creating, setCreating] = useState(false);
  const [edit, setEdit] = useState<{ slug: string; session: number } | null>(null);
  const [open, setOpen] = useState(false);

  const pages = admin.pages.slice().sort((a, b) => a.name.localeCompare(b.name));
  const taken = pages.map(page => page.slug);

  const openPage = (slug: string) => {
    setEdit({ slug, session: (edit?.session ?? 0) + 1 });
    setOpen(true);
  };

  if (admin.loading) {
    return (
      <AdminPage slot="admin-legal">
        <AdminPanel>
          <p className="text-body text-muted-foreground">{t('loading')}</p>
        </AdminPanel>
      </AdminPage>
    );
  }

  if (admin.error) {
    return (
      <AdminPage slot="admin-legal">
        <AdminPanel>
          <div role="alert" className="flex flex-col items-start gap-3">
            <p className="text-body text-muted-foreground">{t('error')}</p>
            <Button className="font-bold" onClick={admin.retry}>
              {t('retry')}
            </Button>
          </div>
        </AdminPanel>
      </AdminPage>
    );
  }

  const page = edit ? admin.pages.find(item => item.slug === edit.slug) : undefined;

  return (
    <AdminPage slot="admin-legal">
      <AdminPanel>
        <Button className="w-full rounded-xl font-bold sm:w-auto" onClick={() => setCreating(true)}>
          <Plus className="size-4" aria-hidden />
          {t('newPage.button')}
        </Button>
      </AdminPanel>
      <AdminPanel title={t('pages.title')} flush={true}>
        {pages.length === 0 && (
          <Empty className="px-8 py-14">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <FileText />
              </EmptyMedia>
              <EmptyTitle>{t('empty.title')}</EmptyTitle>
              <EmptyDescription>{t('empty.text')}</EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button className="rounded-xl font-bold" onClick={() => setCreating(true)}>
                <Plus className="size-4" aria-hidden />
                {t('newPage.button')}
              </Button>
            </EmptyContent>
          </Empty>
        )}
        {pages.map(item => {
          const complete = Boolean(item.content);
          const state = !item.isActive
            ? { label: t('status.inactive'), variant: 'outline' as const }
            : complete
              ? { label: t('status.complete'), variant: 'default' as const }
              : { label: t('status.empty'), variant: 'secondary' as const };
          return (
            <button
              key={item.slug}
              type="button"
              onClick={() => openPage(item.slug)}
              className="flex min-h-14 w-full items-center gap-3 border-b border-border/50 px-4 text-left transition-colors hover:bg-accent/50 focus-visible:bg-accent focus-visible:outline-none"
            >
              <span className="min-w-0 flex-1 truncate text-body font-bold">{item.name}</span>
              <Badge variant={state.variant}>{state.label}</Badge>
              <ChevronRight className="size-4 text-muted-foreground" aria-hidden />
            </button>
          );
        })}
        <p className="px-4 py-3 text-caption text-muted-foreground">{t('hint')}</p>
      </AdminPanel>
      <NewLegalPageDrawer
        open={creating}
        onOpenChange={setCreating}
        taken={taken}
        onCreated={slug => {
          admin.reload();
          openPage(slug);
        }}
      />
      {edit && page && (
        <LegalPageDrawer
          key={edit.session}
          page={page}
          open={open}
          onOpenChange={setOpen}
          onChanged={admin.reload}
        />
      )}
    </AdminPage>
  );
};
