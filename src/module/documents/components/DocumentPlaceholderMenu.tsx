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

/** Searchable list of all placeholders of the template; a choice inserts `{name}` into the editor. */
export const DocumentPlaceholderMenu: React.FC<{
  placeholders: string[];
  required?: string[];
  onPick: (name: string) => void;
}> = ({ placeholders, required = [], onPick }) => (
  <DropdownMenu>
    <DropdownMenuTrigger asChild>
      <Button variant="outline" size="icon-lg" className="size-10 rounded-md bg-background shadow-sm" aria-label="Platzhalter" title="Platzhalter">
        <Braces className="size-5" />
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end" className="w-72 p-0">
      <Command>
        <CommandInput placeholder="Platzhalter suchen" />
        <CommandList className="max-h-80">
          <CommandEmpty>Kein Platzhalter gefunden</CommandEmpty>
          {placeholders.map(name => (
            <CommandItem key={name} value={name} onSelect={() => onPick(name)}>
              <span className="flex w-full items-center gap-2">
                <span className="font-mono">{`{${name}}`}</span>
                {required.includes(name) && <span className="ml-auto text-xs text-muted-foreground">Pflicht</span>}
              </span>
            </CommandItem>
          ))}
        </CommandList>
      </Command>
    </DropdownMenuContent>
  </DropdownMenu>
);
