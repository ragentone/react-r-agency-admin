import { cn } from '@ui/lib/utils';
import {
  FileUpload,
  FileUploadDescription,
  FileUploadDropzone,
  FileUploadList,
  FileUploadTitle,
  FileUploadTrigger,
} from '@ui/shad-cn/components/file-upload.tsx';
import React, { useId } from 'react';
import { useTranslation } from 'react-i18next';

import { AdminButton } from './AdminButton';
import { AdminField, type IAdminFieldProps } from './AdminField';

export interface IAdminFileUploadProps extends IAdminFieldProps {
  /** MIME types and extensions, e.g. `{ 'application/zip': ['.zip'] }`. */
  accept?: Record<string, string[]>;
  maxFiles?: number;
  disabled?: boolean;
  /** Text under the drop title, e.g. "Bis 20 MB". */
  hint?: string;
  /** Called with the accepted files after every change. */
  onFilesChange?: (files: File[]) => void;
}

/** File drop zone with a picker button and the chosen files as a list. */
export const AdminFileUpload: React.FC<IAdminFileUploadProps> = ({
  accept,
  maxFiles = 1,
  disabled,
  hint,
  onFilesChange,
  label,
  description,
  error,
  required,
}) => {
  const { t } = useTranslation('base');
  const generated = useId();
  return (
    <AdminField
      id={generated}
      label={label}
      description={description}
      error={error}
      required={required}
    >
      <FileUpload
        accept={accept}
        maxFiles={maxFiles}
        disabled={disabled}
        onFileChange={({ acceptedFiles }) => onFilesChange?.(acceptedFiles)}
        className="w-full"
      >
        <FileUploadDropzone
          className={cn('rounded-xl border-border/50', error && 'border-destructive')}
        >
          <FileUploadTitle>{t('adminKit.upload.drop')}</FileUploadTitle>
          {hint && <FileUploadDescription>{hint}</FileUploadDescription>}
          <FileUploadTrigger asChild>
            <AdminButton type="button" variant="outline" disabled={disabled}>
              {t('adminKit.upload.pick')}
            </AdminButton>
          </FileUploadTrigger>
        </FileUploadDropzone>
        <FileUploadList className="border-border/50" />
      </FileUpload>
    </AdminField>
  );
};
