import React from 'react';

import type { IMailTemplateDraft } from '../types';
import { MailerBlockEditor } from './MailerBlockEditor';

/** The body of the mail as blocks (content tab). */
export const MailerTemplateForm: React.FC<{
  draft: IMailTemplateDraft;
  onChange: (draft: IMailTemplateDraft) => void;
}> = ({ draft, onChange }) => (
  <MailerBlockEditor blocks={draft.blocks} onChange={blocks => onChange({ ...draft, blocks })} />
);
