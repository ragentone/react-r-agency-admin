import { useSeo } from '@core/seo/use.seo.ts';
import { useAdminAccess } from '@module/admin/hooks';
import { cn } from '@ui/lib/utils';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { Lock, Pencil } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { SITE_PAGE_COLUMN, SitePageBlocks } from '../blocks';
import { type useSitePage } from '../hooks';
import { useSitePageEdit } from '../hooks/use.site.page.edit';
import { formatDate } from '../utils';
import { AdminPageFormDrawer } from './AdminPageFormDrawer';
import { SitePageStatus } from './AdminPageItem';
import { SitePageHtml } from './SitePageHtml';
import { SitePageStates } from './SitePageStates';

/** First absolute image url of the blocks (banner, image …) – social preview of the page. */
const firstBlockImage = (blocks: unknown[]): string | undefined => {
  for (const block of blocks ?? []) {
    const url = (block as { imageUrl?: unknown } | null)?.imageUrl;
    if (typeof url === 'string' && /^https?:\/\//.test(url)) return url;
  }
  return undefined;
};

/**
 * Public view of a dynamic page (`/site/$slug`). Drafts are only delivered to admins.
 * Admins edit the page right here: "Edit" opens the editor drawer on top of the page.
 */
export const SitePageView: React.FC<
  { slug: string } & Pick<ReturnType<typeof useSitePage>, 'state' | 'retry' | 'replace'>
> = ({ slug, state, retry, replace }) => {
  const { t, i18n } = useTranslation('admin-site');
  const admin = useAdminAccess();
  const { editOpen, setEditOpen, editing, loadError, saving, openEdit, submit, deletePage } =
    useSitePageEdit(slug, replace);
  // Head (title, description, preview image, Article/WebPage data) – runtime shared/seo.
  const ready = state.status === 'ready' ? state.page : null;
  useSeo(
    ready
      ? {
          title: ready.title,
          description: ready.summary || undefined,
          image: firstBlockImage(ready.blocks),
          type: 'article',
          publishedAt: ready.publishedAt,
          modifiedAt: ready.updatedAt,
          noindex:
            !ready.published || ready.visibility === 'authenticated' || ready.seoIndex === false,
        }
      : null
  );

  if (state.status !== 'ready') return <SitePageStates state={state} retry={retry} />;

  const { page } = state;
  const blocks = page.blocks ?? [];
  const firstBlock = blocks[0];
  // A banner at the top replaces the default title header (its title becomes the h1).
  const heroFirst = firstBlock?.type === 'hero';
  const heroTitle = heroFirst && 'title' in firstBlock.data && Boolean(firstBlock.data.title);
  const created = t('sitePage.created', { date: formatDate(page.createdAt, i18n.language) });
  const updated = t('sitePage.updated', { date: formatDate(page.updatedAt, i18n.language) });
  return (
    <article className="pb-[max(3rem,env(safe-area-inset-bottom))]">
      {admin && (
        <div className={cn(SITE_PAGE_COLUMN, 'py-3')}>
          <div className="flex items-center gap-2 rounded-xl border border-border/50 px-3 py-2">
            <SitePageStatus published={page.published} />
            {page.visibility === 'authenticated' && (
              <Lock
                className="size-3.5 shrink-0 text-muted-foreground"
                aria-label={t('pages.access.authenticated')}
              />
            )}
            <span className="min-w-0 flex-1 truncate text-caption text-muted-foreground">
              {page.published ? t('sitePage.adminHint') : t('sitePage.draftHint')}
            </span>
            <Button
              onClick={() => void openEdit(page)}
              variant="outline"
              size="sm"
              className="border-border/50"
            >
              <Pencil className="size-3.5" aria-hidden="true" />
              {t('sitePage.edit')}
            </Button>
          </div>
        </div>
      )}
      {!heroFirst && (
        <header className={cn(SITE_PAGE_COLUMN, 'pt-6 pb-8')}>
          <h1 className="text-2xl font-bold tracking-tight break-words text-foreground sm:text-3xl">
            {page.title}
          </h1>
          {page.summary && (
            <p className="mt-2 text-body text-muted-foreground sm:text-base">{page.summary}</p>
          )}
        </header>
      )}
      {heroFirst && !heroTitle && <h1 className="sr-only">{page.title}</h1>}
      {blocks.length > 0 ? (
        <SitePageBlocks blocks={blocks} />
      ) : (
        <SitePageHtml html={page.content} className={SITE_PAGE_COLUMN} />
      )}
      <div className={SITE_PAGE_COLUMN}>
        <p className="mt-12 border-t border-border/50 pt-4 text-caption text-muted-foreground tabular-nums">
          <span className="block">{created}</span>
          <span className="block">{updated}</span>
        </p>
      </div>

      {admin && (
        <AdminPageFormDrawer
          open={editOpen}
          onOpenChange={setEditOpen}
          mode="edit"
          page={editing}
          loadError={loadError}
          saving={saving}
          onSubmit={submit}
          onDelete={deletePage}
          showViewLink={false}
        />
      )}
    </article>
  );
};
