import { PageBlockManager } from '@core/blocks/manager.ts';

import { htmlToText } from '../../utils';
import { isAppBlock, type PageBlock } from '../types';

/** Short preview line of a block in the editor list ('' = nothing filled in yet). */
export const blockSummary = (block: PageBlock): string => {
  if (isAppBlock(block)) {
    const definition = PageBlockManager.get(block.type);
    return definition?.summary?.(block.data) ?? '';
  }
  switch (block.type) {
    case 'hero':
      return block.data.title || block.data.text || (block.data.imageUrl ? '🖼' : '');
    case 'image':
      return block.data.caption || block.data.alt || (block.data.imageUrl ? '🖼' : '');
    case 'split':
      return block.data.title || block.data.text || (block.data.imageUrl ? '🖼' : '');
    case 'cards':
      return (
        block.data.title ||
        block.data.items
          .map(item => item.title)
          .filter(Boolean)
          .join(' · ')
      );
    case 'cta':
    case 'notice':
      return block.data.title || block.data.text;
    case 'text':
      return htmlToText(block.data.html).slice(0, 120);
    case 'faq':
      return (
        block.data.title ||
        block.data.items
          .map(item => item.question)
          .filter(Boolean)
          .join(' · ')
      );
    case 'quote':
      return block.data.author || block.data.text;
    case 'video':
      return block.data.caption || block.data.url;
    case 'pricing':
      return (
        block.data.title ||
        block.data.items
          .map(plan => plan.name)
          .filter(Boolean)
          .join(' · ')
      );
    case 'timeline':
      return (
        block.data.title ||
        block.data.items
          .map(item => item.date || item.title)
          .filter(Boolean)
          .join(' → ')
      );
    case 'compare':
      return block.data.title || block.data.caption;
    case 'chart':
      return (
        block.data.title ||
        block.data.items
          .map(item => item.label)
          .filter(Boolean)
          .join(' · ')
      );
    case 'map':
      return block.data.title || block.data.address;
    case 'event':
      return block.data.title || block.data.location;
    case 'carousel':
      return (
        block.data.title ||
        block.data.items.find(item => item.caption)?.caption ||
        `${block.data.items.filter(item => item.imageUrl).length}`
      );
    case 'divider':
      return '';
    case 'code':
      return block.data.title || block.data.code.split('\n')[0] || '';
    case 'stats':
      return (
        block.data.title ||
        block.data.items
          .map(item => [item.value, item.label].filter(Boolean).join(' '))
          .filter(Boolean)
          .join(' · ')
      );
    case 'steps':
      return (
        block.data.title ||
        block.data.items
          .map(item => item.title)
          .filter(Boolean)
          .join(' → ')
      );
    case 'tabs':
      return (
        block.data.title ||
        block.data.items
          .map(item => item.label)
          .filter(Boolean)
          .join(' · ')
      );
    case 'countdown':
      return block.data.title;
    case 'table': {
      const columns = block.data.columns.length;
      const rows = block.data.rows.length;
      return (
        block.data.title ||
        block.data.columns
          .map(column => column.label)
          .filter(Boolean)
          .join(' · ') ||
        (rows ? `${columns} × ${rows}` : '')
      );
    }
    case 'contact':
      return block.data.title || block.data.phone || block.data.email || block.data.address;
    case 'toc':
      return block.data.title;
    case 'columns':
      return (
        block.data.title ||
        block.data.items
          .map(item => htmlToText(item.html).slice(0, 40))
          .filter(Boolean)
          .join(' | ')
      );
    case 'downloads':
      return (
        block.data.title ||
        block.data.items
          .map(item => item.label)
          .filter(Boolean)
          .join(' · ')
      );
    default:
      return '';
  }
};
