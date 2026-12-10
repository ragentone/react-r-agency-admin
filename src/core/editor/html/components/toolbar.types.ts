import type { Editor } from '@tiptap/react';
import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

import type {
  HtmlEditorColorOptions,
  HtmlEditorDateTimeOptions,
  HtmlEditorEmojiOptions,
  HtmlEditorFeatureFlags,
  HtmlEditorHeadingLevel,
  HtmlEditorMode,
} from '../types';

/** One toolbar button: what it does and when it is shown and enabled. */
export interface ToolbarAction {
  key: string;
  icon: LucideIcon;
  enabled: boolean;
  shortcut?: string;
  active?: boolean;
  disabled?: boolean;
  run: () => void;
  confirm?: boolean;
}

export interface HtmlEditorToolbarProps {
  editor: Editor;
  features: HtmlEditorFeatureFlags;
  headingLevels: HtmlEditorHeadingLevel[];
  mode?: HtmlEditorMode;
  onModeChange?: (mode: HtmlEditorMode) => void;
  emojiPicker?: HtmlEditorEmojiOptions;
  colorPicker?: HtmlEditorColorOptions;
  dateTimePicker?: HtmlEditorDateTimeOptions;
  /** Extra buttons at the end of the insert group (see `toolbarExtras`). */
  extras?: ReactNode;
  className?: string;
  inert?: boolean;
}
