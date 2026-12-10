import { useEditorState } from '@tiptap/react';
import { cn } from '@ui/lib/utils';
import { Separator } from '@ui/shad-cn/components/separator';
import { CodeXmlIcon } from 'lucide-react';
import { Fragment, type ReactNode, useRef } from 'react';
import { useTranslation } from 'react-i18next';

import { scrollFadeMask, useScrollFade } from '../hooks/use.scroll.fade';
import {
  alignLabelKey,
  HTML_EDITOR_ALIGNMENTS,
  type HtmlEditorAlignment,
} from './html-editor-align.const.ts';
import { HtmlEditorAlignMenu } from './HtmlEditorAlignMenu';
import { HtmlEditorColorPopover } from './HtmlEditorColorPopover';
import { HtmlEditorDateTimePopover } from './HtmlEditorDateTimePopover';
import { HtmlEditorEmojiPopover } from './HtmlEditorEmojiPopover';
import { HtmlEditorHeadingMenu } from './HtmlEditorHeadingMenu';
import { HtmlEditorImagePopover } from './HtmlEditorImagePopover';
import { HtmlEditorLinkPopover } from './HtmlEditorLinkPopover';
import { HtmlEditorToolbarButton } from './HtmlEditorToolbarButton';
import { buildToolbarActions } from './toolbar.actions';
import { readToolbarState } from './toolbar.state';
import type { HtmlEditorToolbarProps, ToolbarAction } from './toolbar.types';

export type { HtmlEditorToolbarProps } from './toolbar.types';

export function HtmlEditorToolbar({
  editor,
  features: f,
  headingLevels,
  mode = 'visual',
  onModeChange,
  emojiPicker,
  colorPicker,
  dateTimePicker,
  extras,
  className,
  inert,
}: HtmlEditorToolbarProps) {
  const { t } = useTranslation('editor');
  const source = mode === 'source';
  const scrollRef = useRef<HTMLDivElement>(null);
  const fade = useScrollFade(scrollRef);
  const mask = scrollFadeMask(fade);

  // A replaced (destroyed) editor has no view / schema anymore – see getEditorHtml().
  const s = useEditorState({
    editor,
    selector: ({ editor: e }) => readToolbarState(e, f, headingLevels),
  });

  // Marks can't be applied inside code blocks.
  const markDisabled = source || s.codeBlock;
  const actions = buildToolbarActions({ editor, features: f, state: s, source, markDisabled });

  const renderAction = ({ key, confirm = false, icon: Icon, ...action }: ToolbarAction) => (
    <HtmlEditorToolbarButton
      key={key}
      label={t(
        (HTML_EDITOR_ALIGNMENTS as readonly string[]).includes(key)
          ? alignLabelKey(key as HtmlEditorAlignment)
          : `html.toolbar.${key}`
      )}
      shortcut={action.shortcut}
      active={action.active}
      disabled={action.disabled}
      onClick={action.run}
      confirm={confirm}
      preserveFocus
    >
      <Icon />
    </HtmlEditorToolbarButton>
  );

  const renderGroup = (list: ToolbarAction[]) =>
    list.filter(action => action.enabled).map(renderAction);

  const insertGroup: ReactNode[] = [
    f.link && (
      <HtmlEditorLinkPopover key="link" editor={editor} active={s.link} disabled={source} />
    ),
    f.image && <HtmlEditorImagePopover key="image" editor={editor} disabled={source} />,
    f.dateTime && (
      <HtmlEditorDateTimePopover
        key="dateTime"
        editor={editor}
        active={s.dateTime}
        disabled={source}
        options={dateTimePicker}
      />
    ),
    f.emoji && (
      <HtmlEditorEmojiPopover key="emoji" editor={editor} disabled={source} options={emojiPicker} />
    ),
    ...renderGroup(actions.extra),
    extras,
  ].filter(Boolean);

  const groups: ReactNode[][] = [
    renderGroup(actions.history),
    f.heading && headingLevels.length > 0
      ? [
          <HtmlEditorHeadingMenu
            key="heading"
            editor={editor}
            levels={headingLevels}
            current={s.heading}
            disabled={source}
          />,
        ]
      : [],
    renderGroup(actions.marks),
    f.textColor || f.backgroundColor
      ? [
          <HtmlEditorColorPopover
            key="color"
            editor={editor}
            textColor={f.textColor}
            backgroundColor={f.backgroundColor}
            currentText={s.textColor}
            currentBackground={s.backgroundColor}
            disabled={markDisabled}
            options={colorPicker}
          />,
        ]
      : [],
    renderGroup(actions.blocks),
    f.textAlign
      ? [
          // Wide: four buttons. Narrow: one dropdown.
          <div key="align" className="hidden items-center gap-0.5 @xl/html-editor:flex">
            {actions.align.map(renderAction)}
          </div>,
          <HtmlEditorAlignMenu
            key="align-menu"
            editor={editor}
            current={s.align}
            disabled={source}
            className="@xl/html-editor:hidden"
          />,
        ]
      : [],
    insertGroup,
  ].filter(group => group.length > 0);

  const showSource = f.source && !!onModeChange;
  if (groups.length === 0 && !showSource) return null;

  return (
    <div
      role="toolbar"
      aria-label={t('html.toolbar.label')}
      inert={inert}
      aria-hidden={inert || undefined}
      className={cn('flex items-start gap-0.5 border-b border-input bg-background p-1', className)}
    >
      <div
        ref={scrollRef}
        className={cn(
          // Narrow: one swipeable row. Wide: wrap onto multiple rows.
          'flex min-w-0 flex-1 items-center gap-0.5 overflow-x-auto overscroll-x-contain *:shrink-0',
          '[scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
          '@2xl/html-editor:flex-wrap @2xl/html-editor:overflow-visible'
        )}
        style={{ maskImage: mask, WebkitMaskImage: mask }}
      >
        {groups.map((group, index) => (
          <Fragment key={index}>
            {index > 0 && (
              <Separator orientation="vertical" className="mx-0.5 h-5 w-px bg-border sm:mx-1" />
            )}
            {group}
          </Fragment>
        ))}
      </div>
      {showSource && (
        <>
          {groups.length > 0 && (
            <Separator orientation="vertical" className="mx-0.5 h-5 w-px self-center bg-border" />
          )}
          <HtmlEditorToolbarButton
            label={t('html.toolbar.source')}
            active={source}
            onClick={() => onModeChange(source ? 'visual' : 'source')}
            className="shrink-0"
          >
            <CodeXmlIcon />
          </HtmlEditorToolbarButton>
        </>
      )}
    </div>
  );
}
