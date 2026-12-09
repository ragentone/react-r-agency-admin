import type { Completion, CompletionContext, CompletionSource } from '@codemirror/autocomplete';

import type { IDocumentSetting } from '../template.api';
import { DOC_KIT, FILTERS, PLACEHOLDER_INFO, PROP_VALUES } from './document-kit';

/** Inserts a component as a tag pair (or a self-closing tag) and puts the cursor inside. */
const insertComponent =
  (name: string, isVoid?: boolean) =>
  (view: { dispatch: (tr: object) => void }, _completion: Completion, from: number, to: number) => {
    const text = isVoid ? `<${name} />` : `<${name}></${name}>`;
    const cursor = isVoid ? from + text.length : from + name.length + 2;
    view.dispatch({ changes: { from, to, insert: text }, selection: { anchor: cursor } });
  };

const kitOptions = (): Completion[] =>
  DOC_KIT.map(c => ({ label: c.name, type: 'class', detail: 'Dokument-Kit', info: c.info, apply: insertComponent(c.name, c.void) }));

const placeholderOptions = (placeholders: string[], required: string[], boost: string[] = []): Completion[] =>
  [...placeholders, 'settings'].map(name => ({
    label: name,
    type: 'variable',
    detail: required.includes(name) ? 'Platzhalter · Pflicht' : name === 'settings' ? 'Einstellungen' : 'Platzhalter',
    info: PLACEHOLDER_INFO[name],
    boost: boost.includes(name) ? 10 : 0,
  }));

/** `settings.` → the switches of the type, with their label. */
const settingsMember =
  (settings: IDocumentSetting[]): CompletionSource =>
  (context: CompletionContext) => {
    const match = context.matchBefore(/settings\.\w*/);
    if (!match) return null;
    return {
      from: match.from + 'settings.'.length,
      options: settings.map(setting => ({
        label: setting.key,
        type: 'property',
        detail: `Schalter · Standard ${setting.default ? 'an' : 'aus'}`,
        info: [setting.label, setting.description].filter(Boolean).join(' – '),
      })),
    };
  };

/** `<DocItems ` → props of that component; `items={` → the placeholders that fit that prop first. */
const insideTag =
  (placeholders: string[], required: string[]): CompletionSource =>
  (context: CompletionContext) => {
    const value = context.matchBefore(/<([A-Z]\w*)[^<>]*\s(\w+)=\{\w*$/);
    if (value) {
      const prop = /(\w+)=\{\w*$/.exec(value.text)?.[1] ?? '';
      const word = context.matchBefore(/\w*/);
      return { from: word ? word.from : context.pos, options: placeholderOptions(placeholders, required, PROP_VALUES[prop]) };
    }
    const tag = context.matchBefore(/<([A-Z]\w*)\s+[^<>]*$/);
    // Inside an open `{…}` there are no props to suggest.
    if (!tag || (tag.text.match(/\{/g)?.length ?? 0) !== (tag.text.match(/\}/g)?.length ?? 0)) return null;
    const component = DOC_KIT.find(c => c.name === /<([A-Z]\w*)/.exec(tag.text)?.[1]);
    if (!component) return null;
    const used = new Set([...tag.text.matchAll(/(\w+)=/g)].map(m => m[1]));
    const word = context.matchBefore(/\w*/);
    return {
      from: word ? word.from : context.pos,
      options: component.props
        .filter(name => !used.has(name))
        .map(name => ({ label: name, type: 'property', detail: component.name, apply: `${name}={` })),
    };
  };

/** A typed word → placeholders, switches as conditions, filters and components. After `<` only components. */
const byWord =
  (placeholders: string[], required: string[], settings: IDocumentSetting[]): CompletionSource =>
  (context: CompletionContext) => {
    if (context.matchBefore(/<[A-Z]\w*\s+[^<>]*$/) || context.matchBefore(/settings\.\w*/)) return null;
    const open = context.matchBefore(/<\w*/);
    if (open) return { from: open.from + 1, options: kitOptions() };
    const word = context.matchBefore(/\w+/);
    if (!word && !context.explicit) return null;
    return {
      from: word ? word.from : context.pos,
      options: [
        ...placeholderOptions(placeholders, required),
        ...settings.map(setting => ({
          label: `settings.${setting.key} &&`,
          type: 'keyword',
          detail: 'Nur wenn Schalter an',
          info: setting.label,
          apply: `settings.${setting.key} && `,
        })),
        ...FILTERS.map(f => ({ label: f.name, type: 'function', detail: 'Filter', info: f.info, apply: `${f.name}(` })),
        ...kitOptions(),
      ],
    };
  };

/** All completion sources of a document template. */
export const documentJsxCompletions = (
  placeholders: string[],
  required: string[] = [],
  settings: IDocumentSetting[] = []
): CompletionSource[] => [settingsMember(settings), insideTag(placeholders, required), byWord(placeholders, required, settings)];
