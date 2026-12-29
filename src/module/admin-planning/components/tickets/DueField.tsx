import { AppDialog } from '@ui/components/AppDialog.tsx';
import { cn } from '@ui/lib/utils';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { AnimatedCalendarStandalone } from '@ui/shad-cn/components/calender.tsx';
import { CalendarIcon } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { calendarLocale } from '../../utils/calendar';

/** Due date as `YYYY-MM-DD`: a button that opens the calendar in a dialog. */
export const DueField: React.FC<{
  value: string;
  label: string;
  disabled?: boolean;
  className?: string;
  onChange: (value: string) => void;
}> = ({ value, label, disabled, className, onChange }) => {
  const { t, i18n } = useTranslation('admin-planning');
  const [open, setOpen] = useState(false);
  const calendar = calendarLocale(i18n.language);
  const date = value ? new Date(`${value}T12:00:00`) : undefined;
  const pick = (next: string) => {
    setOpen(false);
    onChange(next);
  };

  return (
    <>
      <Button
        type="button"
        variant="outline"
        size="xl"
        fullWidth
        disabled={disabled}
        aria-label={label}
        className={cn('justify-start gap-2 border-border/50 font-normal', className)}
        onClick={() => setOpen(true)}
      >
        <CalendarIcon aria-hidden className="size-4 shrink-0" />
        <span className={cn('truncate', !date && 'text-muted-foreground')}>
          {date ? date.toLocaleDateString(i18n.language, { dateStyle: 'medium' }) : t('due.none')}
        </span>
      </Button>
      <AppDialog
        open={open}
        onOpenChange={setOpen}
        title={label}
        size="sm"
        bodyClassName="flex justify-center p-4 [&_[role=application]]:border-border/50 [&_[role=application]]:shadow-none [&_button]:shadow-none"
        footer={
          value ? (
            <Button type="button" variant="ghost" fullWidth onClick={() => pick('')}>
              {t('due.clear')}
            </Button>
          ) : undefined
        }
      >
        <AnimatedCalendarStandalone
          mode="single"
          value={date}
          locale={calendar.locale}
          localeStrings={calendar.strings}
          weekStartsOn={calendar.weekStartsOn}
          showClearButton={false}
          showTodayButton={false}
          onChange={(next: Date | undefined) => {
            if (next) pick(next.toLocaleDateString('sv-SE'));
          }}
        />
      </AppDialog>
    </>
  );
};
