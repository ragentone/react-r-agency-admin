import { cn } from '@ui/lib/utils';
import { ChevronRight } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

export interface IAdminTreeNode {
  id: string;
  label: string;
  icon?: React.ReactNode;
  /** Small text on the right, e.g. a count. */
  meta?: React.ReactNode;
  children?: IAdminTreeNode[];
}

interface IAdminTreeProps {
  nodes: IAdminTreeNode[];
  selectedId?: string | null;
  onSelect?: (node: IAdminTreeNode) => void;
  /** Branches start expanded. */
  defaultOpen?: boolean;
  label?: string;
}

/** Nested list with expandable branches. Each row is at least 44 px tall. */
export const AdminTree: React.FC<IAdminTreeProps> = ({
  nodes,
  selectedId,
  onSelect,
  defaultOpen = true,
  label,
}) => (
  <ul role="tree" aria-label={label} className="flex flex-col gap-0.5">
    {nodes.map(node => (
      <AdminTreeItem
        key={node.id}
        node={node}
        depth={0}
        selectedId={selectedId}
        onSelect={onSelect}
        defaultOpen={defaultOpen}
      />
    ))}
  </ul>
);

interface IItemProps {
  node: IAdminTreeNode;
  depth: number;
  selectedId?: string | null;
  onSelect?: (node: IAdminTreeNode) => void;
  defaultOpen: boolean;
}

const AdminTreeItem: React.FC<IItemProps> = ({
  node,
  depth,
  selectedId,
  onSelect,
  defaultOpen,
}) => {
  const { t } = useTranslation('base');
  const [open, setOpen] = useState(defaultOpen);
  const hasChildren = !!node.children?.length;
  const selected = node.id === selectedId;

  return (
    <li
      role="treeitem"
      aria-level={depth + 1}
      aria-selected={selected}
      aria-expanded={hasChildren ? open : undefined}
    >
      <div
        className={cn('flex items-center gap-1 rounded-md pr-2', selected && 'bg-accent font-bold')}
        style={{ paddingLeft: depth * 16 }}
      >
        {hasChildren ? (
          <button
            type="button"
            aria-label={open ? t('adminKit.tree.collapse') : t('adminKit.tree.expand')}
            onClick={() => setOpen(value => !value)}
            className="grid size-11 shrink-0 place-items-center"
          >
            <ChevronRight
              className={cn('size-4 transition-transform', open && 'rotate-90')}
              aria-hidden
            />
          </button>
        ) : (
          <span className="size-11 shrink-0" aria-hidden />
        )}
        <button
          type="button"
          onClick={() => onSelect?.(node)}
          className="flex min-h-11 min-w-0 flex-1 items-center gap-2 text-left"
        >
          {node.icon}
          <span className="truncate">{node.label}</span>
          {node.meta && (
            <span className="ml-auto shrink-0 text-caption text-muted-foreground">{node.meta}</span>
          )}
        </button>
      </div>
      {hasChildren && open && (
        <ul role="group" className="flex flex-col gap-0.5">
          {node.children?.map(child => (
            <AdminTreeItem
              key={child.id}
              node={child}
              depth={depth + 1}
              selectedId={selectedId}
              onSelect={onSelect}
              defaultOpen={defaultOpen}
            />
          ))}
        </ul>
      )}
    </li>
  );
};
