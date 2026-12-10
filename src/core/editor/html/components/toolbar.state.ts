import type { Editor } from '@tiptap/react';

import { normalizeColor } from '../../color';
import type { HtmlEditorFeatureFlags, HtmlEditorHeadingLevel } from '../types';
import type { HtmlEditorAlignment } from './html-editor-align.const.ts';
import { HTML_EDITOR_ALIGNMENTS } from './html-editor-align.const.ts';

/** What the toolbar shows: active marks, list and heading state, undo and redo. */
export interface HtmlEditorToolbarState {
  bold: boolean;
  italic: boolean;
  underline: boolean;
  strike: boolean;
  code: boolean;
  highlight: boolean;
  link: boolean;
  dateTime: boolean;
  textColor: ReturnType<typeof normalizeColor>;
  backgroundColor: ReturnType<typeof normalizeColor>;
  bulletList: boolean;
  orderedList: boolean;
  blockquote: boolean;
  codeBlock: boolean;
  heading: number;
  align: HtmlEditorAlignment;
  canUndo: boolean;
  canRedo: boolean;
}

/** Toolbar state while the editor is being replaced (nothing active, nothing to undo). */
export const INACTIVE_TOOLBAR_STATE: HtmlEditorToolbarState = {
  bold: false,
  italic: false,
  underline: false,
  strike: false,
  code: false,
  highlight: false,
  link: false,
  dateTime: false,
  textColor: null,
  backgroundColor: null,
  bulletList: false,
  orderedList: false,
  blockquote: false,
  codeBlock: false,
  heading: 0,
  align: 'left',
  canUndo: false,
  canRedo: false,
};

/** Reads the toolbar state from the editor. Commands only exist when their extension is loaded. */
export const readToolbarState = (
  e: Editor,
  f: HtmlEditorFeatureFlags,
  headingLevels: HtmlEditorHeadingLevel[]
): HtmlEditorToolbarState =>
  e.isDestroyed
    ? INACTIVE_TOOLBAR_STATE
    : {
        bold: e.isActive('bold'),
        italic: e.isActive('italic'),
        underline: e.isActive('underline'),
        strike: e.isActive('strike'),
        code: e.isActive('code'),
        highlight: e.isActive('highlight'),
        link: e.isActive('link'),
        dateTime: e.isActive('dateTime'),
        textColor: f.textColor ? normalizeColor(e.getAttributes('textStyle').color) : null,
        backgroundColor: f.backgroundColor
          ? normalizeColor(e.getAttributes('textStyle').backgroundColor)
          : null,
        bulletList: e.isActive('bulletList'),
        orderedList: e.isActive('orderedList'),
        blockquote: e.isActive('blockquote'),
        codeBlock: e.isActive('codeBlock'),
        heading: headingLevels.find(level => e.isActive('heading', { level })) ?? 0,
        align: HTML_EDITOR_ALIGNMENTS.find(align => e.isActive({ textAlign: align })) ?? 'left',
        canUndo: f.history && e.can().undo(),
        canRedo: f.history && e.can().redo(),
      };
