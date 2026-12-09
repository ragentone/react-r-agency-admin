import { Button } from '@ui/shad-cn/components/button.tsx';
import { Input } from '@ui/shad-cn/components/input.tsx';
import { Label } from '@ui/shad-cn/components/label.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { type IMailTestAttachment, MailTemplateApi } from '../api';
import { TEST_FILE_LIMITS } from '../const';
import type { IJsxError } from '../types';
import { MailerJsxErrors } from './MailerJsxErrors';
import { MailerTestDocuments } from './MailerTestDocuments';
import { MailerTestFiles } from './MailerTestFiles';

/** File as base64 (without the data-URL prefix) for the test mail. */
const toAttachment = (file: File) =>
  new Promise<IMailTestAttachment>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () =>
      resolve({
        filename: file.name,
        contentType: file.type,
        contentBase64: String(reader.result).split(',')[1] ?? '',
      });
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });

/** Sends the JSX body with sample values, optional files and documents as a test mail to one address. Nothing is saved. */
export const MailerTemplateTest: React.FC<{ mailKey: string; jsx: string }> = ({ mailKey, jsx }) => {
  const { t } = useTranslation('admin-mailer');
  const [email, setEmail] = useState('');
  const [files, setFiles] = useState<File[]>([]);
  const [documents, setDocuments] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState<IJsxError[]>([]);
  const [status, setStatus] = useState<string | null>(null);
  const total = files.reduce((sum, file) => sum + file.size, 0);
  const tooMany = files.length > TEST_FILE_LIMITS.files || total > TEST_FILE_LIMITS.bytes;

  const test = async () => {
    setBusy(true);
    setStatus(null);
    try {
      const attachments = await Promise.all(files.map(toAttachment));
      const result = await MailTemplateApi.testJsx(mailKey, jsx, email, attachments, documents);
      setErrors(result.errors ?? []);
      if (result.success) return setStatus(t('preview.sent'));
      if (result.errors?.length) return setStatus(null);
      setStatus(result.error === 'attachments_too_large' ? t('test.tooLarge') : t('preview.failed'));
    } catch {
      setStatus(t('preview.failed'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-2">
        <Label htmlFor="mail-test-email">{t('preview.email')}</Label>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <Input
            size="lg"
            className="w-full min-w-0"
            id="mail-test-email"
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
          <Button variant="outline" disabled={!email.includes('@') || tooMany || busy} onClick={test}>
            {t('preview.send')}
          </Button>
        </div>
      </div>
      <MailerTestFiles files={files} onChange={setFiles} />
      <MailerTestDocuments value={documents} onChange={setDocuments} />
      <MailerJsxErrors errors={errors} />
      {status && <p className="text-muted-foreground">{status}</p>}
    </div>
  );
};
