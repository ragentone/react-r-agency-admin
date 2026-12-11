import { AdminButton, AdminDatePicker, AdminField, AdminSelect } from '@ui/admin-kit';
import { X } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

const STEP = 15;
const pad = (value: number) => String(value).padStart(2, '0');
const TIME_OPTIONS = Array.from({ length: (24 * 60) / STEP }, (_, index) => {
  const minutes = index * STEP;
  const value = `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;
  return { value, label: value };
});
const DEFAULT_TIME = '12:00';

/** Local time of an ISO string, rounded down to the 15-minute grid. */
const toTime = (date: Date) => `${pad(date.getHours())}:${pad(Math.floor(date.getMinutes() / STEP) * STEP)}`;

/**
 * End of the maintenance: calendar drawer for the day, 15-minute list for the time.
 * Value is an ISO string (local time is combined from day and time).
 */
export const MaintenanceUntilField: React.FC<{
  value: string | null;
  onChange: (iso: string | null) => void;
  label: string;
  description: string;
}> = ({ value, onChange, label, description }) => {
  const { t } = useTranslation('admin-frontend');
  const parsed = value ? new Date(value) : null;
  const day = parsed && !Number.isNaN(parsed.getTime()) ? parsed : undefined;
  const time = day ? toTime(day) : '';

  const combine = (date: Date, hhmm: string) => {
    const [hours, minutes] = hhmm.split(':').map(Number);
    return new Date(date.getFullYear(), date.getMonth(), date.getDate(), hours, minutes).toISOString();
  };

  const pickDay = (next: Date | undefined) => {
    if (!next) return onChange(null);
    onChange(combine(next, time || DEFAULT_TIME));
  };

  const pickTime = (next: string) => {
    if (day) onChange(combine(day, next));
  };

  return (
    <AdminField id="maintenance-until" label={label} description={description}>
      <div className="flex flex-col gap-2">
        <div className="grid grid-cols-[minmax(0,1fr)_7.5rem] gap-2">
          <AdminDatePicker
            id="maintenance-until"
            title={label}
            placeholder={t('maintenance.untilDate')}
            value={day}
            onChange={pickDay}
          />
          <AdminSelect
            id="maintenance-until-time"
            value={time}
            options={TIME_OPTIONS}
            onChange={pickTime}
            disabled={!day}
            placeholder={t('maintenance.untilTime')}
          />
        </div>
        {day && (
          <AdminButton
            variant="ghost"
            size="sm"
            className="self-start"
            icon={<X className="size-4" />}
            onClick={() => onChange(null)}
          >
            {t('maintenance.untilClear')}
          </AdminButton>
        )}
      </div>
    </AdminField>
  );
};
