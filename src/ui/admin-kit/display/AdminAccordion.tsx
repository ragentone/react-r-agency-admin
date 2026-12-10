import { cn } from '@ui/lib/utils';
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@ui/shad-cn/components/accordion.tsx';
import React from 'react';

export interface IAdminAccordionItem {
  value: string;
  title: string;
  description?: string;
  content: React.ReactNode;
}

interface IAdminAccordionProps {
  items: IAdminAccordionItem[];
  /** Several panels can be open at the same time. */
  multiple?: boolean;
  defaultValue?: string[];
  className?: string;
}

/** Stacked panels in one bordered block. Each trigger is at least 56 px tall. */
export const AdminAccordion: React.FC<IAdminAccordionProps> = ({
  items,
  multiple,
  defaultValue,
  className,
}) => (
  <Accordion
    multiple={multiple}
    defaultValue={defaultValue}
    className={cn('overflow-hidden rounded-xl border border-border/50', className)}
  >
    {items.map(item => (
      <AccordionItem key={item.value} value={item.value} className="border-border/50 px-4">
        <AccordionTrigger className="min-h-14 items-center gap-3 py-2 text-body">
          <span className="min-w-0 flex-1">
            <span className="block font-bold">{item.title}</span>
            {item.description && (
              <span className="block text-caption font-normal text-muted-foreground">
                {item.description}
              </span>
            )}
          </span>
        </AccordionTrigger>
        <AccordionPanel className="pb-4 text-body">{item.content}</AccordionPanel>
      </AccordionItem>
    ))}
  </Accordion>
);
