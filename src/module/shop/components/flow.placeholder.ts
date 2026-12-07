import { type EditorState,Plugin, PluginKey } from '@tiptap/pm/state';
import type { EditorView } from '@tiptap/pm/view';
import { Extension } from '@tiptap/react';

/** Placeholders the flow mails replace (see runtime utils/flow.helpers.ts). */
export const PLACEHOLDER_KEYS = ['number', 'name', 'email', 'status', 'total'] as const;

/** Open placeholder menu: `from` is the position of `{`, `to` the end of the typed text. */
export interface IPlaceholderMenu {
  from: number;
  to: number;
  options: readonly string[];
  index: number;
  /** Viewport position below the `{`, for a fixed-position menu. */
  x: number;
  y: number;
}

interface IPluginState {
  menu: Omit<IPlaceholderMenu, 'x' | 'y'> | null;
  dismissed: number | null;
}

type Meta = { type: 'move'; delta: number } | { type: 'close' };

const key = new PluginKey<IPluginState>('shopPlaceholder');

const detect = (
  state: EditorState,
  dismissed: number | null,
  index: number,
  prev: IPluginState['menu']
): IPluginState['menu'] => {
  const { $from, empty } = state.selection;
  if (!empty || !$from.parent.isTextblock) return null;
  const before = $from.parent.textBetween(0, $from.parentOffset, undefined, '￼');
  const match = /\{(\w*)$/.exec(before);
  if (!match) return null;
  const from = $from.pos - match[0].length;
  if (from === dismissed) return null;
  const options = PLACEHOLDER_KEYS.filter(k => k.startsWith(match[1]));
  if (!options.length) return null;
  const same = prev?.from === from && prev.to === $from.pos;
  return { from, to: $from.pos, options, index: same ? Math.min(index, options.length - 1) : 0 };
};

/** Replaces `{query` with `{key}` and places the cursor behind it. */
export const insertPlaceholder = (view: EditorView, menu: IPlaceholderMenu, name: string) => {
  view.dispatch(view.state.tr.insertText(`{${name}}`, menu.from, menu.to));
  view.focus();
};

/** Typing `{` opens a menu of the placeholders; arrows, Enter/Tab pick, Escape closes. */
export const ShopPlaceholder = Extension.create<{ onMenu?: (menu: IPlaceholderMenu | null) => void }>({
  name: 'shopPlaceholder',

  addOptions() {
    return { onMenu: undefined };
  },

  addProseMirrorPlugins() {
    const onMenu = this.options.onMenu;
    return [
      new Plugin<IPluginState>({
        key,
        state: {
          init: (_config, state) => ({ menu: detect(state, null, 0, null), dismissed: null }),
          apply(tr, prev, _old, next) {
            const meta = tr.getMeta(key) as Meta | undefined;
            let index = prev.menu?.index ?? 0;
            let dismissed = prev.dismissed;
            if (meta?.type === 'move' && prev.menu) {
              const size = prev.menu.options.length;
              index = (index + meta.delta + size) % size;
            }
            if (meta?.type === 'close' && prev.menu) dismissed = prev.menu.from;
            return { menu: detect(next, dismissed, index, prev.menu), dismissed };
          },
        },
        props: {
          handleKeyDown(view, event) {
            const menu = key.getState(view.state)?.menu;
            if (!menu) return false;
            if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
              const delta = event.key === 'ArrowDown' ? 1 : -1;
              view.dispatch(view.state.tr.setMeta(key, { type: 'move', delta }));
              return true;
            }
            if (event.key === 'Escape') {
              view.dispatch(view.state.tr.setMeta(key, { type: 'close' }));
              return true;
            }
            if (event.key === 'Enter' || event.key === 'Tab') {
              const name = menu.options[menu.index];
              insertPlaceholder(view, { ...menu, x: 0, y: 0 }, name);
              return true;
            }
            return false;
          },
        },
        view: () => ({
          update(view) {
            const menu = key.getState(view.state)?.menu;
            if (!menu) return onMenu?.(null);
            const at = view.coordsAtPos(menu.from);
            onMenu?.({ ...menu, x: at.left, y: at.bottom });
          },
          destroy() {
            onMenu?.(null);
          },
        }),
      }),
    ];
  },
});
