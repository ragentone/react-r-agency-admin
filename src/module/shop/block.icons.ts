import {
  CircleHelp,
  FolderTree,
  Image,
  Images,
  LayoutGrid,
  List,
  ListOrdered,
  Mail,
  PanelTop,
  Text,
} from 'lucide-react';

import type { ShopBlockType } from './block.types';

export const SHOP_BLOCK_ICONS: Record<ShopBlockType, typeof Text> = {
  banner: PanelTop,
  text: Text,
  image: Image,
  items: LayoutGrid,
  categories: FolderTree,
  references: Images,
  steps: ListOrdered,
  faq: CircleHelp,
  contact: Mail,
  listing: List,
};
