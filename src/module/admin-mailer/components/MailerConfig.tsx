import React from 'react';

import { MailerSettingsForm } from './MailerSettingsForm';
import { MailerSmtpCard } from './MailerSmtpCard';

/** Konfiguration des Mailers: Absender und Firma, danach Prüfung des Versands. */
export const MailerConfig: React.FC = () => (
  <div className="flex flex-col gap-6">
    <MailerSettingsForm />
    <MailerSmtpCard />
  </div>
);
