import { AppDrawer } from '@ui/patterns/drawer';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { Input } from '@ui/shad-cn/components/input.tsx';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@ui/shad-cn/components/empty.tsx';
import { Plus, Settings, Type } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { AdminPage } from '../../admin/ui/AdminPage';
import { AdminPanel } from '../../admin/ui/AdminPanel';
import { TEXT_BLOCK_PAGE_SIZE_DEFAULT } from '../const';
import type { ITextBlockItem } from '../types';
import { useTextBlocks } from '../use.text.blocks';
import { TextBlockCacheSwitch } from './TextBlockCacheSwitch';
import { TextBlockDrawer } from './TextBlockDrawer';
import { TextBlockPagination } from './TextBlockPagination';
import { TextBlockTable } from './TextBlockTable';

/** List of all blocks with search and pages; the editor opens in a drawer. */
export const TextBlockArea: React.FC = () => {
  const { t } = useTranslation('text-blocks');
  const admin = useTextBlocks();
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState<number>(TEXT_BLOCK_PAGE_SIZE_DEFAULT);
  const [open, setOpen] = useState(false);
  const [configOpen, setConfigOpen] = useState(false);
  const [editing, setEditing] = useState<ITextBlockItem | null>(null);
  // Counts the openings: every opening starts with a fresh drawer state.
  const [session, setSession] = useState(0);

  const search = query.trim().toLowerCase();
  const shown = admin.blocks.filter(
    block => !search || block.key.includes(search) || block.title.toLowerCase().includes(search)
  );
  // A search or a smaller list can leave the current page behind: clamp it.
  const pageCount = Math.max(1, Math.ceil(shown.length / pageSize));
  const current = Math.min(page, pageCount);
  const pageBlocks = shown.slice((current - 1) * pageSize, current * pageSize);

  const openEditor = (block: ITextBlockItem | null) => {
    setEditing(block);
    setSession(value => value + 1);
    setOpen(true);
  };

  let content: React.ReactNode;
  if (admin.loading) content = <p className="text-body text-muted-foreground">{t('loading')}</p>;
  else if (admin.error) {
    content = (
      <div role="alert" className="flex flex-col items-start gap-3">
        <p className="text-body text-muted-foreground">{t('error.load')}</p>
        <Button className="font-bold" onClick={admin.retry}>
          {t('retry')}
        </Button>
      </div>
    );
  } else if (!admin.blocks.length) {
    content = (
      <Empty className="px-8 py-14">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <Type />
          </EmptyMedia>
          <EmptyTitle>{t('emptyState.title')}</EmptyTitle>
          <EmptyDescription>{t('emptyState.text')}</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button className="rounded-xl font-bold" onClick={() => openEditor(null)}>
            <Plus className="size-4" aria-hidden />
            {t('newBlock')}
          </Button>
        </EmptyContent>
      </Empty>
    );
  } else if (!shown.length)
    content = <p className="text-body text-muted-foreground">{t('empty')}</p>;
  else {
    content = (
      <div className="flex flex-col gap-4">
        <TextBlockTable blocks={pageBlocks} onOpen={openEditor} />
        <TextBlockPagination
          page={current}
          pageCount={pageCount}
          pageSize={pageSize}
          onPageChange={setPage}
          onPageSizeChange={size => {
            setPageSize(size);
            setPage(1);
          }}
        />
      </div>
    );
  }

  return (
    <AdminPage slot="admin-text-blocks">
      <AdminPanel>
        <div className="flex items-center gap-2">
          <Input
            value={query}
            placeholder={t('search')}
            onChange={event => {
              setQuery(event.target.value);
              setPage(1);
            }}
            className="h-9 rounded-xl border-border/50 text-sm sm:max-w-sm"
          />
          <Button
            variant="outline"
            size="icon-md"
            className="ml-auto rounded-xl border-border/50"
            onClick={() => setConfigOpen(true)}
            aria-label={t('config.title')}
            title={t('config.title')}
          >
            <Settings className="size-4" />
          </Button>
          <Button
            size="icon-md"
            className="rounded-xl"
            onClick={() => openEditor(null)}
            aria-label={t('newBlock')}
            title={t('newBlock')}
          >
            <Plus className="size-4" />
          </Button>
        </div>
      </AdminPanel>
      <AdminPanel>{content}</AdminPanel>
      <AppDrawer
        open={configOpen}
        onOpenChange={setConfigOpen}
        title={t('config.title')}
        size="auto"
      >
        <TextBlockCacheSwitch />
      </AppDrawer>
      <TextBlockDrawer
        key={session}
        block={editing}
        open={open}
        onOpenChange={setOpen}
        onSaved={admin.reload}
        blocks={admin.blocks}
      />
    </AdminPage>
  );
};
