import React from 'react';

import type { IMailPlaceholder, IMailTemplateDraft } from '../types';
import { MailerBlockEditor } from './MailerBlockEditor';

/** The body of the mail as blocks (content tab). */
export const MailerTemplateForm: React.FC<{
  draft: IMailTemplateDraft;
  placeholders: IMailPlaceholder[];
  onChange: (draft: IMailTemplateDraft) => void;
}> = ({ draft, placeholders, onChange }) => (
  <MailerBlockEditor
    blocks={draft.blocks}
    placeholders={placeholders}
    onChange={blocks => onChange({ ...draft, blocks })}
  />
);
