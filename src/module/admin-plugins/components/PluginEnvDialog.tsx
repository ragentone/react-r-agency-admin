import { AdminButton, AdminDetailDrawer } from '@ui/admin-kit';
import { Alert, AlertTitle } from '@ui/shad-cn/components/alert.tsx';
import { Form, Formik } from 'formik';
import React, { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { PluginApi } from '../api';
import { parseEnv, serializeEnv } from '../env.format';
import { createEnvValidationSchema, type IEnvFormValues } from '../env.validation';
import { PluginEnvEditor } from './PluginEnvEditor';

interface IPluginEnvDialogProps {
  pluginId: string;
  pluginName: string;
  /** Env file of the project, e.g. `.env.dev`. */
  path: string;
  onClose: () => void;
}

/** Env file in the detail drawer with a validated key/value form. Mount it with a `key` per path. */
export const PluginEnvDialog: React.FC<IPluginEnvDialogProps> = ({
  pluginId,
  pluginName,
  path,
  onClose,
}) => {
  const { t } = useTranslation('admin-plugins');
  const [content, setContent] = useState<string | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const schema = useMemo(() => createEnvValidationSchema(t), [t]);
  const initialValues = useMemo<IEnvFormValues>(
    () => ({ rows: parseEnv(content ?? '') }),
    [content]
  );

  useEffect(() => {
    let active = true;
    void PluginApi.readFile(pluginId, path).then(result => {
      if (!active) return;
      if (result.success) setContent(result.content ?? '');
      else setLoadError(result.error ?? 'unknown');
    });
    return () => {
      active = false;
    };
  }, [pluginId, path]);

  const onSubmit = async (values: IEnvFormValues) => {
    setSaveError(null);
    const result = await PluginApi.writeFile(pluginId, path, serializeEnv(values.rows));
    if (result.success) {
      toast.success(t('plugins.code.saved', { path }));
      onClose();
    } else {
      setSaveError(result.error ?? 'unknown');
    }
  };

  return (
    <Formik<IEnvFormValues>
      initialValues={initialValues}
      validationSchema={schema}
      enableReinitialize
      onSubmit={onSubmit}
    >
      {({ dirty, isSubmitting, isValid, resetForm, submitForm }) => {
        const requestClose = () => {
          if (dirty) {
            toast.warning(t('plugins.code.unsaved'));
            return;
          }
          onClose();
        };
        return (
          <AdminDetailDrawer
            open
            onOpenChange={open => !open && requestClose()}
            title={path}
            description={pluginName}
            loaded={content !== null}
            error={
              loadError
                ? t(`plugins.code.errors.${loadError}`, {
                    defaultValue: t('plugins.code.errors.unknown'),
                  })
                : null
            }
            onSave={submitForm}
            dirty={dirty}
            valid={isValid}
            busy={isSubmitting}
            saveLabel={isSubmitting ? t('plugins.code.saving') : t('plugins.code.save')}
            secondaryAction={
              <AdminButton
                variant="outline"
                disabled={!dirty || isSubmitting}
                onClick={() => resetForm()}
              >
                {t('plugins.code.discard')}
              </AdminButton>
            }
          >
            <Form className="flex flex-col gap-3 px-4 py-3">
              {saveError && (
                <Alert variant="destructive">
                  <AlertTitle>
                    {t(`plugins.code.errors.${saveError}`, {
                      defaultValue: t('plugins.code.errors.unknown'),
                    })}
                  </AlertTitle>
                </Alert>
              )}
              {content !== null && <PluginEnvEditor disabled={isSubmitting} />}
            </Form>
          </AdminDetailDrawer>
        );
      }}
    </Formik>
  );
};
