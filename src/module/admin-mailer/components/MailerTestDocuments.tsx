import { cn } from '@ui/lib/utils';
import { Badge } from '@ui/shad-cn/components/badge.tsx';
import { Button } from '@ui/shad-cn/components/button.tsx';
import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
} from '@ui/shad-cn/components/command.tsx';
import { Popover, PopoverContent, PopoverTrigger } from '@ui/shad-cn/components/popover.tsx';
import { Check, FileText, X } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { type IMailDocumentType, MailTemplateApi } from '../api';

/** Document types attached to the test mail; the runtime renders them with their example data. */
export const MailerTestDocuments: React.FC<{
  value: string[];
  onChange: (keys: string[]) => void;
}> = ({ value, onChange }) => {
  const { t } = useTranslation('admin-mailer');
  const [types, setTypes] = useState<IMailDocumentType[]>([]);

  useEffect(() => {
    let cancelled = false;
    void MailTemplateApi.documentTypes().then(result => {
      if (!cancelled) setTypes(result.templates ?? []);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const toggle = (key: string, on: boolean) =>
    onChange(on ? [...value, key] : value.filter(item => item !== key));
  const label = (key: string) => types.find(type => type.key === key)?.label ?? key;

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center gap-2">
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" className="border-border/50">
              <FileText />
              {t('test.document')}
            </Button>
          </PopoverTrigger>
          <PopoverContent align="start" className="w-72 border-border/50 p-0">
            <Command>
              <CommandInput placeholder={t('test.documentSearch')} />
              <CommandList className="max-h-80">
                <CommandEmpty>{t('test.documentsEmpty')}</CommandEmpty>
                {types.map(type => {
                  const on = value.includes(type.key);
                  return (
                    <CommandItem
                      key={type.key}
                      value={`${type.label} ${type.key}`}
                      onSelect={() => toggle(type.key, !on)}
                    >
                      <Check className={cn('size-4', !on && 'invisible')} />
                      <span className="truncate">{type.label}</span>
                      <span className="ml-auto font-mono text-xs text-muted-foreground">{type.key}</span>
                    </CommandItem>
                  );
                })}
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>
        <span className="text-sm text-muted-foreground">{t('test.documentHint')}</span>
      </div>
      {value.length > 0 && (
        <ul className="flex flex-wrap gap-2">
          {value.map(key => (
            <li key={key}>
              <Badge variant="outline" className="gap-1 border-border/50 py-1 pl-2.5 pr-1">
                <span className="max-w-48 truncate">{label(key)}.pdf</span>
                <button
                  type="button"
                  className="rounded-full p-0.5 hover:bg-accent"
                  aria-label={t('test.remove', { name: label(key) })}
                  onClick={() => toggle(key, false)}
                >
                  <X className="size-3.5" />
                </button>
              </Badge>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
