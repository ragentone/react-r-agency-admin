import { Badge } from '@ui/shad-cn/components/badge.tsx';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { Paperclip, X } from 'lucide-react';
import React, { useRef } from 'react';
import { useTranslation } from 'react-i18next';

import { TEST_FILE_LIMITS } from '../const';


const size = (bytes: number) =>
  bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;

/** Files sent with the test mail: picker plus the chosen files, each removable. */
export const MailerTestFiles: React.FC<{
  files: File[];
  onChange: (files: File[]) => void;
}> = ({ files, onChange }) => {
  const { t } = useTranslation('admin-mailer');
  const inputRef = useRef<HTMLInputElement>(null);
  const total = files.reduce((sum, file) => sum + file.size, 0);
  const tooMany = files.length > TEST_FILE_LIMITS.files || total > TEST_FILE_LIMITS.bytes;

  const add = (list: FileList | null) => {
    if (list?.length) onChange([...files, ...Array.from(list)]);
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="outline" className="border-border/50" onClick={() => inputRef.current?.click()}>
          <Paperclip />
          {t('test.attach')}
        </Button>
        <span className="text-sm text-muted-foreground">{t('test.attachHint')}</span>
        <input ref={inputRef} type="file" multiple hidden onChange={event => add(event.target.files)} />
      </div>
      {files.length > 0 && (
        <ul className="flex flex-wrap gap-2">
          {files.map((file, index) => (
            <li key={`${file.name}-${index}`}>
              <Badge variant="outline" className="gap-1 border-border/50 py-1 pl-2.5 pr-1">
                <span className="max-w-48 truncate">{file.name}</span>
                <span className="text-muted-foreground">{size(file.size)}</span>
                <button
                  type="button"
                  className="rounded-full p-0.5 hover:bg-accent"
                  aria-label={t('test.remove', { name: file.name })}
                  onClick={() => onChange(files.filter((_, i) => i !== index))}
                >
                  <X className="size-3.5" />
                </button>
              </Badge>
            </li>
          ))}
        </ul>
      )}
      {tooMany && <p className="text-sm text-destructive">{t('test.tooLarge')}</p>}
    </div>
  );
};
