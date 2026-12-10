import type { Editor } from '@tiptap/react';
import {
  BoldIcon,
  CodeIcon,
  HighlighterIcon,
  ItalicIcon,
  ListIcon,
  ListOrderedIcon,
  MinusIcon,
  QuoteIcon,
  Redo2Icon,
  RemoveFormattingIcon,
  SquareCodeIcon,
  StrikethroughIcon,
  Trash,
  UnderlineIcon,
  Undo2Icon,
} from 'lucide-react';

import type { HtmlEditorFeatureFlags } from '../types';
import {
  HTML_EDITOR_ALIGN_ICONS,
  HTML_EDITOR_ALIGN_SHORTCUTS,
  HTML_EDITOR_ALIGNMENTS,
} from './html-editor-align.const.ts';
import type { HtmlEditorToolbarState } from './toolbar.state';
import type { ToolbarAction } from './toolbar.types';

export interface ToolbarActionContext {
  editor: Editor;
  features: HtmlEditorFeatureFlags;
  state: HtmlEditorToolbarState;
  /** Source mode: visual commands are off. */
  source: boolean;
  /** Marks can't be applied inside code blocks. */
  markDisabled: boolean;
}

/** All toolbar buttons, grouped the way the toolbar shows them. */
export const buildToolbarActions = ({
  editor,
  features: f,
  state: s,
  source,
  markDisabled,
}: ToolbarActionContext) => {
  const chain = () => editor.chain().focus();

  const history: ToolbarAction[] = [
    {
      key: 'undo',
      icon: Undo2Icon,
      enabled: f.history,
      shortcut: 'Mod-Z',
      disabled: source || !s.canUndo,
      run: () => chain().undo().run(),
    },
    {
      key: 'redo',
      icon: Redo2Icon,
      enabled: f.history,
      shortcut: 'Mod-Shift-Z',
      disabled: source || !s.canRedo,
      run: () => chain().redo().run(),
    },
  ];

  const marks: ToolbarAction[] = [
    {
      key: 'bold',
      icon: BoldIcon,
      enabled: f.bold,
      shortcut: 'Mod-B',
      active: s.bold,
      disabled: markDisabled,
      run: () => chain().toggleBold().run(),
    },
    {
      key: 'italic',
      icon: ItalicIcon,
      enabled: f.italic,
      shortcut: 'Mod-I',
      active: s.italic,
      disabled: markDisabled,
      run: () => chain().toggleItalic().run(),
    },
    {
      key: 'underline',
      icon: UnderlineIcon,
      enabled: f.underline,
      shortcut: 'Mod-U',
      active: s.underline,
      disabled: markDisabled,
      run: () => chain().toggleUnderline().run(),
    },
    {
      key: 'strike',
      icon: StrikethroughIcon,
      enabled: f.strike,
      shortcut: 'Mod-Shift-S',
      active: s.strike,
      disabled: markDisabled,
      run: () => chain().toggleStrike().run(),
    },
    {
      key: 'code',
      icon: CodeIcon,
      enabled: f.code,
      shortcut: 'Mod-E',
      active: s.code,
      disabled: markDisabled,
      run: () => chain().toggleCode().run(),
    },
    {
      key: 'highlight',
      icon: HighlighterIcon,
      enabled: f.highlight,
      shortcut: 'Mod-Shift-H',
      active: s.highlight,
      disabled: markDisabled,
      run: () => chain().toggleHighlight().run(),
    },
  ];

  const blocks: ToolbarAction[] = [
    {
      key: 'bulletList',
      icon: ListIcon,
      enabled: f.bulletList,
      shortcut: 'Mod-Shift-8',
      active: s.bulletList,
      disabled: source,
      run: () => chain().toggleBulletList().run(),
    },
    {
      key: 'orderedList',
      icon: ListOrderedIcon,
      enabled: f.orderedList,
      shortcut: 'Mod-Shift-7',
      active: s.orderedList,
      disabled: source,
      run: () => chain().toggleOrderedList().run(),
    },
    {
      key: 'blockquote',
      icon: QuoteIcon,
      enabled: f.blockquote,
      shortcut: 'Mod-Shift-B',
      active: s.blockquote,
      disabled: source,
      run: () => chain().toggleBlockquote().run(),
    },
    {
      key: 'codeBlock',
      icon: SquareCodeIcon,
      enabled: f.codeBlock,
      shortcut: 'Mod-Alt-C',
      active: s.codeBlock,
      disabled: source,
      run: () => chain().toggleCodeBlock().run(),
    },
    {
      key: 'clear',
      icon: Trash,
      enabled: f.clear,
      run: () => editor.commands.clearContent(true),
      confirm: true,
      shortcut: 'Mod-C',
    },
  ];

  const align: ToolbarAction[] = HTML_EDITOR_ALIGNMENTS.map(alignment => ({
    key: alignment,
    icon: HTML_EDITOR_ALIGN_ICONS[alignment],
    enabled: f.textAlign,
    shortcut: HTML_EDITOR_ALIGN_SHORTCUTS[alignment],
    active: s.align === alignment,
    disabled: source,
    run: () => chain().setTextAlign(alignment).run(),
  }));

  const extra: ToolbarAction[] = [
    {
      key: 'horizontalRule',
      icon: MinusIcon,
      enabled: f.horizontalRule,
      disabled: source,
      run: () => chain().setHorizontalRule().run(),
    },
    {
      key: 'clearFormatting',
      icon: RemoveFormattingIcon,
      enabled: f.clearFormatting,
      disabled: source,
      run: () => chain().unsetAllMarks().clearNodes().run(),
    },
  ];

  return { history, marks, blocks, align, extra };
};
