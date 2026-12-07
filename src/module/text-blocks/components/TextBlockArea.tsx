import { Button } from '@ui/shad-cn/components/button.tsx';
import { Input } from '@ui/shad-cn/components/input.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { AdminPage } from '../../admin/ui/AdminPage';
import { AdminPanel } from '../../admin/ui/AdminPanel';
import type { ITextBlockItem } from '../types';
import { useTextBlocks } from '../use.text.blocks';
import { TextBlockDrawer } from './TextBlockDrawer';
import { TextBlockRow } from './TextBlockRow';

/** List of all blocks with search; the editor opens in a drawer. */
export const TextBlockArea: React.FC = () => {
  const { t } = useTranslation('text-blocks');
  const admin = useTextBlocks();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<ITextBlockItem | null>(null);
  // Counts the openings: every opening starts with a fresh drawer state.
  const [session, setSession] = useState(0);

  const search = query.trim().toLowerCase();
  const shown = admin.blocks.filter(
    block => !search || block.key.includes(search) || block.title.toLowerCase().includes(search)
  );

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
  } else if (!shown.length)
    content = <p className="text-body text-muted-foreground">{t('empty')}</p>;
  else {
    content = (
      <div className="flex flex-col gap-3">
        {shown.map(block => (
          <TextBlockRow key={block.key} block={block} onOpen={() => openEditor(block)} />
        ))}
      </div>
    );
  }

  return (
    <AdminPage slot="admin-text-blocks">
      <AdminPanel>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Input
            value={query}
            placeholder={t('search')}
            onChange={event => setQuery(event.target.value)}
            className="h-12 rounded-xl border-border/50 text-base sm:max-w-sm"
          />
          <Button className="h-12 font-bold sm:ml-auto" onClick={() => openEditor(null)}>
            {t('newBlock')}
          </Button>
        </div>
      </AdminPanel>
      <AdminPanel>{content}</AdminPanel>
      <TextBlockDrawer
        key={session}
        block={editing}
        open={open}
        onOpenChange={setOpen}
        onSaved={admin.reload}
      />
    </AdminPage>
  );
};
