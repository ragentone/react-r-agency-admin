import type { Completion, CompletionContext, CompletionSource } from '@codemirror/autocomplete';

/** Document kit components and their props (mirrors src/shared/documents/templates/kit). */
export const DOC_KIT: { name: string; props: string[]; void?: boolean }[] = [
  { name: 'DocumentLayout', props: ['title'] },
  { name: 'DocHeader', props: ['company', 'logo'], void: true },
  { name: 'DocAddress', props: ['lines'], void: true },
  { name: 'DocMeta', props: ['rows'], void: true },
  { name: 'DocText', props: [] },
  { name: 'DocNote', props: [] },
  { name: 'DocItems', props: ['items', 'labels'], void: true },
  { name: 'DocTotals', props: ['rows'], void: true },
  { name: 'DocSignature', props: ['name'], void: true },
  { name: 'DocFooter', props: ['lines'], void: true },
];

/** Filters callable in templates (mirrors jsx.filters.ts). */
const FILTERS = [
  { name: 'money', info: 'Betrag in Euro, z. B. money(order.total)' },
  { name: 'date', info: 'Datum, z. B. date(order.createdAt)' },
  { name: 'count', info: 'Anzahl eines Arrays' },
];

/** Inserts a component as a tag pair (or a self-closing tag) and puts the cursor inside. */
const insertComponent =
  (name: string, isVoid?: boolean) =>
  (view: { dispatch: (tr: object) => void }, _completion: Completion, from: number, to: number) => {
    const text = isVoid ? `<${name} />` : `<${name}></${name}>`;
    const cursor = isVoid ? from + text.length : from + name.length + 2;
    view.dispatch({ changes: { from, to, insert: text }, selection: { anchor: cursor } });
  };

/** `<DocItems ` → props of that component. */
const propsOfTag: CompletionSource = (context: CompletionContext) => {
  const tag = context.matchBefore(/<([A-Z]\w*)\s+\w*/);
  if (!tag) return null;
  const component = DOC_KIT.find(c => c.name === /<([A-Z]\w*)/.exec(tag.text)?.[1]);
  if (!component) return null;
  const word = context.matchBefore(/\w*/);
  return {
    from: word ? word.from : context.pos,
    options: component.props.map(name => ({ label: name, type: 'property', apply: `${name}={` })),
  };
};

/** A typed word → placeholders, filters and components. After `<` only components. */
const byWord = (placeholders: string[]): CompletionSource => (context: CompletionContext) => {
  if (context.matchBefore(/<[A-Z]\w*\s+[^<>]*$/)) return null;
  const open = context.matchBefore(/<\w*/);
  if (open) {
    return {
      from: open.from + 1,
      options: DOC_KIT.map(c => ({ label: c.name, type: 'class', detail: 'Dokument-Kit', apply: insertComponent(c.name, c.void) })),
    };
  }
  const word = context.matchBefore(/\w+/);
  if (!word && !context.explicit) return null;
  return {
    from: word ? word.from : context.pos,
    options: [
      ...placeholders.map(name => ({ label: name, type: 'variable', detail: 'Platzhalter' })),
      ...FILTERS.map(filter => ({ label: filter.name, type: 'function', detail: 'Filter', info: filter.info, apply: `${filter.name}(` })),
      ...DOC_KIT.map(c => ({ label: c.name, type: 'class', detail: 'Dokument-Kit', apply: insertComponent(c.name, c.void) })),
    ],
  };
};

/** All completion sources of a document template. */
export const documentJsxCompletions = (placeholders: string[]): CompletionSource[] => [propsOfTag, byWord(placeholders)];
