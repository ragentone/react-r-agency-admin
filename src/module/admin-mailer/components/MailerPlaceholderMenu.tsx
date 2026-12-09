import { Button } from '@ui/shad-cn/components/button.tsx';
import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
} from '@ui/shad-cn/components/command.tsx';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@ui/shad-cn/components/dropdown-menu.tsx';
import { Braces } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { IMailPlaceholder } from '../types';

/** Searchable list of all placeholders of the mail; a choice inserts `{name}` into the editor. */
export const MailerPlaceholderMenu: React.FC<{
  placeholders: IMailPlaceholder[];
  onPick: (name: string) => void;
}> = ({ placeholders, onPick }) => {
  const { t } = useTranslation('admin-mailer');
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon-lg" className="size-10 rounded-md bg-background shadow-sm" aria-label={t('code.placeholders')} title={t('code.placeholders')}>
          <Braces className="size-5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-72 p-0">
        <Command>
          <CommandInput placeholder={t('code.searchPlaceholders')} />
          <CommandList className="max-h-80">
            <CommandEmpty>{t('code.noPlaceholder')}</CommandEmpty>
            {placeholders.map(item => (
              <CommandItem
                key={item.name}
                value={`${item.name} ${item.label} ${item.description}`}
                onSelect={() => onPick(item.name)}
                className="flex-col items-start gap-0.5"
              >
                <span className="flex w-full items-center gap-2">
                  <span className="font-mono">{`{${item.name}}`}</span>
                  <span className="ml-auto text-xs text-muted-foreground">
                    {item.required ? t('code.required') : item.label}
                  </span>
                </span>
                <span className="line-clamp-2 text-xs text-muted-foreground">{item.description}</span>
              </CommandItem>
            ))}
          </CommandList>
        </Command>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
