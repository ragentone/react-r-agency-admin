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

/** Searchable list of the template's placeholders; a choice inserts `{name}` into the editor. */
export const DocumentPlaceholderMenu: React.FC<{
  placeholders: string[];
  onPick: (name: string) => void;
}> = ({ placeholders, onPick }) => (
  <DropdownMenu>
    <DropdownMenuTrigger asChild>
      <Button variant="outline" size="icon" className="size-10 rounded-md" aria-label="Platzhalter" title="Platzhalter">
        <Braces className="size-5" />
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="start" className="w-64 p-0">
      <Command>
        <CommandInput placeholder="Platzhalter suchen" />
        <CommandList className="max-h-80">
          <CommandEmpty>Kein Platzhalter gefunden</CommandEmpty>
          {placeholders.map(name => (
            <CommandItem key={name} value={name} onSelect={() => onPick(name)}>
              <span className="font-mono">{`{${name}}`}</span>
            </CommandItem>
          ))}
        </CommandList>
      </Command>
    </DropdownMenuContent>
  </DropdownMenu>
);
