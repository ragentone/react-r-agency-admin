import type { IAccountFormValues } from '@core/account/types';
import { ACCOUNT_DESCRIPTION_MAX_LENGTH } from '@core/account/validation';
import { AdminTextArea } from '@ui/admin-kit';
import { plainTextFromStored } from '@ui/lib/html-to-text';
import { useFormikContext } from 'formik';
import React from 'react';
import { useTranslation } from 'react-i18next';

export interface AccountBioFieldProps {
  disabled?: boolean;
  className?: string;
}

/**
 * "About me" as plain text. Stored in `description`. Old HTML bios are shown as text.
 * Validated by the Yup schema (max. characters).
 */
export const AccountBioField: React.FC<AccountBioFieldProps> = ({ disabled, className }) => {
  const { t } = useTranslation('account');
  const formik = useFormikContext<IAccountFormValues>();

  const isSubmitting = formik?.isSubmitting ?? false;
  const isDisabled = disabled ?? isSubmitting;
  const error = formik?.errors?.description;
  const isInvalid = Boolean(formik?.touched?.description && error);

  return (
    <AdminTextArea
      id="account-description"
      name="description"
      className={className}
      label={t('form.description')}
      placeholder={t('form.descriptionPlaceholder')}
      value={plainTextFromStored(formik?.values?.description ?? '')}
      maxLength={ACCOUNT_DESCRIPTION_MAX_LENGTH}
      disabled={isDisabled}
      error={isInvalid ? error : null}
      onChange={event => {
        void formik?.setFieldValue('description', event.target.value);
      }}
      onBlur={() => {
        void formik?.setFieldTouched('description', true);
      }}
    />
  );
};
