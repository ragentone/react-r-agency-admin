import { Button } from '@ui/shad-cn/components/button.tsx';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@ui/shad-cn/components/dropdown-menu.tsx';
import { Plus } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { BLOCK_TYPES, type MailBlockType } from '../types';

/** Button that adds a new block of the chosen type at the end. */
export const MailerBlockAdd: React.FC<{ onAdd: (type: MailBlockType) => void }> = ({ onAdd }) => {
  const { t } = useTranslation('admin-mailer');
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="self-start">
          <Plus />
          {t('builder.add')}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        {BLOCK_TYPES.map(type => (
          <DropdownMenuItem key={type} onSelect={() => onAdd(type)}>
            {t(`builder.types.${type}`)}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
