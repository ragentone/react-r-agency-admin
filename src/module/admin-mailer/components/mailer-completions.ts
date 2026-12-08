import type { CompletionContext, CompletionSource } from '@codemirror/autocomplete';

import type { IMailPlaceholder, ITranslationEntry } from '../types';

/** Components of the mail kit (src/shared/services/mailer/templates/kit). */
const KIT = [
  'MailLayout',
  'MailHeading',
  'MailText',
  'MailMuted',
  'MailLink',
  'MailButton',
  'MailLinkFallback',
  'MailCallout',
  'MailBadge',
  'MailDivider',
  'MailGreeting',
  'MailSignature',
];

const CONTEXT = 'args.context.';

const placeholderOptions = (placeholders: IMailPlaceholder[]) =>
  placeholders.map(item => ({
    label: item.name,
    detail: item.required ? 'required' : 'optional',
    info: `${item.label}: ${item.description}`,
    type: 'property',
  }));

/** `args.context.` → the placeholders of the mail. */
const afterContext =
  (placeholders: IMailPlaceholder[]): CompletionSource =>
  (context: CompletionContext) => {
    const match = context.matchBefore(/args\.context\.\w*/);
    if (!match) return null;
    return { from: match.from + CONTEXT.length, options: placeholderOptions(placeholders) };
  };

/** A typed word → placeholders (inserted as `args.context.<name>`) and mail kit components. */
const byWord =
  (placeholders: IMailPlaceholder[]): CompletionSource =>
  (context: CompletionContext) => {
    if (context.matchBefore(/args\.context\.\w*/) || context.matchBefore(/\bt\(\s*['"`][\w.-]*/)) {
      return null;
    }
    const word = context.matchBefore(/\w+/);
    if (!word || (word.text.length < 2 && !context.explicit)) return null;
    const options = [
      ...placeholders.map(item => ({
        label: item.name,
        apply: `${CONTEXT}${item.name}`,
        detail: 'placeholder',
        info: item.label,
        type: 'property',
      })),
      ...KIT.map(name => ({ label: name, detail: 'mail kit', type: 'class' })),
    ];
    return { from: word.from, options };
  };

/** `t('…` → the text keys of the mail's namespace, with their German text. */
const translationKeys =
  (translations: ITranslationEntry[]): CompletionSource =>
  (context: CompletionContext) => {
    const match = context.matchBefore(/\bt\(\s*['"`][\w.-]*/);
    if (!match) return null;
    const start = match.text.search(/['"`][\w.-]*$/);
    return {
      from: match.from + start + 1,
      options: translations.map(item => ({ label: item.key, info: item.text, type: 'text' })),
    };
  };

/** All completion sources of a mail: placeholders, mail kit and text keys. */
export const mailCompletions = (
  placeholders: IMailPlaceholder[],
  translations: ITranslationEntry[]
): CompletionSource[] => [
  afterContext(placeholders),
  byWord(placeholders),
  translationKeys(translations),
];
