import { AdminTabsBar } from '@ui/admin-kit';
import { Tabs, TabsContent } from '@ui/shad-cn/components/tabs.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { AdminBlocksEditor } from '../blocks';
import type { usePageImageSession } from '../blocks/utils/image.session';
import type { PageFormState } from '../hooks/use.page.form';
import type { ISitePage } from '../types';
import { PageGeneralFields } from './PageGeneralFields';
import { PageSeoFields } from './PageSeoFields';
import { PageVisibilityFields } from './PageVisibilityFields';

interface IPageFormTabsProps {
  mode: 'create' | 'edit';
  page: ISitePage | null;
  form: PageFormState;
  saving: boolean;
  images: ReturnType<typeof usePageImageSession>;
}

/** Tabs of the page editor: general, blocks, visibility, SEO (new pages: only general). */
export const PageFormTabs: React.FC<IPageFormTabsProps> = ({
  mode,
  page,
  form,
  saving,
  images,
}) => {
  const { t } = useTranslation('admin-site');
  const [tab, setTab] = useState('general');
  const { values, errors, touched, serverError, set } = form;
  const slug = values.slug.replace(/-+$/g, '');
  const edit = mode === 'edit';
  const tabs = [
    { value: 'general', label: t('pages.form.tabs.general') },
    { value: 'blocks', label: t('pages.form.tabs.blocks'), count: values.blocks.length },
    { value: 'visibility', label: t('pages.form.tabs.visibility') },
    { value: 'seo', label: t('pages.form.tabs.seo') },
  ];

  return (
    <Tabs value={tab} onValueChange={setTab} className="px-4 py-5 sm:px-6">
      {edit && <AdminTabsBar fill label={t('pages.form.tabs.label')} tabs={tabs} />}
      {serverError && (
        <p
          role="alert"
          className="mt-5 rounded-xl border border-destructive/30 bg-destructive/10 px-3 py-2.5 text-caption text-destructive"
        >
          {t(serverError)}
        </p>
      )}
      <TabsContent value="general" className="mt-5 space-y-5">
        <PageGeneralFields
          mode={mode}
          page={page}
          values={values}
          slug={slug}
          saving={saving}
          touched={touched}
          titleError={errors.title}
          slugError={errors.slug}
          summaryError={errors.summary}
          set={set}
          setTitle={form.setTitle}
          setSlug={form.setSlug}
        />
      </TabsContent>
      {edit && (
        <>
          <TabsContent value="blocks" className="mt-5">
            <AdminBlocksEditor
              value={values.blocks}
              onChange={blocks => {
                set('blocks', blocks);
                images.sync({ blocks, seoImage: values.seoImage });
              }}
              disabled={saving}
            />
          </TabsContent>
          <TabsContent value="visibility" className="mt-5 space-y-5">
            <PageVisibilityFields
              values={values}
              saving={saving}
              menuOrderError={errors.menuOrder}
              set={set}
              patch={form.patch}
            />
          </TabsContent>
          <TabsContent value="seo" className="mt-5 space-y-5">
            <PageSeoFields
              values={values}
              saving={saving}
              error={errors.canonical}
              onImage={seoImage => {
                set('seoImage', seoImage);
                images.sync({ blocks: values.blocks, seoImage });
              }}
              set={set}
            />
          </TabsContent>
        </>
      )}
    </Tabs>
  );
};
