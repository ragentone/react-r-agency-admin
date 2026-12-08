import type { IMailBlock, MailBlockType } from '../types';

/** Placeholders the mailer fills in at send time. Inserted as `{name}`. */
export const MAIL_PLACEHOLDERS = ['name', 'number', 'total', 'status', 'date', 'time'] as const;

/** A new, empty block of the given type. */
export const newBlock = (type: MailBlockType): IMailBlock => ({
  id: crypto.randomUUID(),
  type,
  text: '',
  label: '',
  url: '',
  html: '',
});
