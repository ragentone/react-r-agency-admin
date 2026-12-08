import type { IMailBlock, MailBlockType } from '../types';

/** A new, empty block of the given type. */
export const newBlock = (type: MailBlockType): IMailBlock => ({
  id: crypto.randomUUID(),
  type,
  text: '',
  label: '',
  url: '',
  html: '',
});
