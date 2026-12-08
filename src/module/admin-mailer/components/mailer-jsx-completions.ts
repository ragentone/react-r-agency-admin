import type { Completion, CompletionContext, CompletionSource } from '@codemirror/autocomplete';

import type { IMailPlaceholder } from '../types';

/** Mail kit components and the props they accept (mirrors src/shared/mailer/jsx/jsx.kit.ts). */
export const KIT_COMPONENTS: { name: string; props: string[]; void?: boolean }[] = [
  { name: 'MailLayout', props: ['title', 'preheader', 'footerNote'] },
  { name: 'MailHeading', props: [] },
  { name: 'MailText', props: [] },
  { name: 'MailMuted', props: [] },
  { name: 'MailCode', props: [] },
  { name: 'MailLink', props: ['href'] },
  { name: 'MailButton', props: ['href', 'tone'] },
  { name: 'MailCallout', props: ['tone', 'title'] },
  { name: 'MailBadge', props: ['tone'] },
  { name: 'MailDivider', props: [], void: true },
  { name: 'MailGreeting', props: ['name'] },
  { name: 'MailSignature', props: ['company'] },
  { name: 'MailAddress', props: ['lines'], void: true },
  { name: 'MailInfo', props: ['title', 'rows'], void: true },
  { name: 'MailImage', props: ['src', 'alt', 'width'], void: true },
  { name: 'MailList', props: ['items'], void: true },
  { name: 'MailSpacer', props: ['height'], void: true },
  { name: 'MailHtml', props: ['html'], void: true },
  { name: 'MailLineItems', props: ['lines'], void: true },
  { name: 'MailLinkFallback', props: ['href'], void: true },
  { name: 'MailTotals', props: ['rows'], void: true },
];

/** Filters callable in templates (mirrors the filters in jsx.kit.ts). */
const FILTERS = [
  { name: 'money', info: 'Betrag in Euro, z. B. money(order.total)' },
  { name: 'date', info: 'Datum, z. B. date(order.createdAt)' },
  { name: 'count', info: 'Anzahl eines Arrays' },
];

/** `t('schluessel', { wert })` – text of the mail's language (mirrors jsx.template.ts). */
const TRANSLATE = {
  name: 't',
  info: 'Text in der Sprache der Mail',
};

/** Inserts a component as a tag pair (or a self-closing tag) and puts the cursor inside. */
const insertComponent =
  (name: string, isVoid?: boolean) =>
  (view: { dispatch: (tr: object) => void }, _completion: Completion, from: number, to: number) => {
    const text = isVoid ? `<${name} />` : `<${name}></${name}>`;
    const cursor = isVoid ? from + text.length : from + name.length + 2;
    view.dispatch({ changes: { from, to, insert: text }, selection: { anchor: cursor } });
  };

/** `<Tag ` → the props of the component. */
const propsOfTag: CompletionSource = (context: CompletionContext) => {
  const tag = context.matchBefore(/<([A-Z]\w*)\s+\w*/);
  if (!tag) return null;
  const component = KIT_COMPONENTS.find(c => c.name === /<([A-Z]\w*)/.exec(tag.text)?.[1]);
  if (!component) return null;
  const word = context.matchBefore(/\w*/);
  return {
    from: word ? word.from : context.pos,
    options: component.props.map(name => ({ label: name, type: 'property', apply: `${name}="` })),
  };
};

/** `bankDetails.` → the fields of that object placeholder. */
const fieldsOfObject =
  (placeholders: IMailPlaceholder[]): CompletionSource =>
  (context: CompletionContext) => {
    const access = context.matchBefore(/\b\w+\.\w*$/);
    if (!access) return null;
    const name = access.text.slice(0, access.text.indexOf('.'));
    const object = placeholders.find(p => p.name === name);
    if (!object?.fields?.length) return null;
    return {
      from: access.from + name.length + 1,
      options: object.fields.map(field => ({ label: field, type: 'property', detail: name, info: `${object.label}: ${object.description}` })),
    };
  };

/** A typed word → placeholders, filters and components. After `<` only components. */
const byWord =
  (placeholders: IMailPlaceholder[]): CompletionSource =>
  (context: CompletionContext) => {
    if (context.matchBefore(/<[A-Z]\w*\s+[^<>]*$/)) return null;
    if (context.matchBefore(/\w\.\w*$/)) return null;
    const open = context.matchBefore(/<\w*/);
    if (open) {
      return {
        from: open.from + 1,
        options: KIT_COMPONENTS.map(c => ({ label: c.name, type: 'class', detail: 'Mail-Kit', apply: c.name })),
      };
    }
    const word = context.matchBefore(/\w+/);
    if (!word && !context.explicit) return null;
    return {
      from: word ? word.from : context.pos,
      options: [
        ...placeholders.map(item => ({
          label: item.name,
          type: 'variable',
          detail: item.required ? 'Pflicht' : 'Platzhalter',
          info: `${item.label}: ${item.description}`,
        })),
        { label: TRANSLATE.name, type: 'function', detail: 'Text', info: TRANSLATE.info, apply: "t('" },
        ...FILTERS.map(filter => ({ label: filter.name, type: 'function', detail: 'Filter', info: filter.info, apply: `${filter.name}(` })),
        ...KIT_COMPONENTS.map(c => ({ label: c.name, type: 'class', detail: 'Mail-Kit', apply: insertComponent(c.name, c.void) })),
      ],
    };
  };

/** All completion sources of a JSX mail body. */
export const mailJsxCompletions = (placeholders: IMailPlaceholder[]): CompletionSource[] => [
  propsOfTag,
  fieldsOfObject(placeholders),
  byWord(placeholders),
];
