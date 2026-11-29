import React from 'react';
import { Translations } from '../i18n/translations';
import { Booking, BookingOccurrence, GroupDef, Language } from '../types';
import { formatISODate, formatWeekdayHeaders, getMonthGrid, getOccurrencesForDate } from '../utils/dateUtils';

interface MonthViewProps {
  t: Translations;
  lang: Language;
  anchorDate: Date;
  bookings: Booking[];
  groups: GroupDef[];
  onSelectDay: (iso: string) => void;
  onSelectBooking: (booking: BookingOccurrence) => void;
}

export const MonthView: React.FC<MonthViewProps> = ({
  t,
  lang,
  anchorDate,
  bookings,
  groups,
  onSelectDay,
  onSelectBooking,
}) => {
  const cells = getMonthGrid(anchorDate);
  const weekdays = formatWeekdayHeaders(lang);
  const todayIso = formatISODate(new Date());
  const currentMonth = anchorDate.getMonth();
  const groupMap = new Map(groups.map((g) => [g.id, g]));

  return (
    <div className="month-card">
      <div className="month-weekdays">
        {weekdays.map((wd) => (
          <div key={wd} className="month-weekday-cell">
            {wd}
          </div>
        ))}
      </div>

      <div className="month-grid">
        {cells.map((day) => {
          const iso = formatISODate(day);
          const isOtherMonth = day.getMonth() !== currentMonth;
          const isToday = iso === todayIso;
          const dayBookings = getOccurrencesForDate(bookings, iso);

          const visible = dayBookings.slice(0, 3);
          const extraCount = dayBookings.length - visible.length;

          return (
            <div
              key={iso}
              className={`month-cell ${isOtherMonth ? 'other-month' : ''} ${isToday ? 'is-today' : ''}`}
              onClick={() => onSelectDay(iso)}
            >
              <div className="month-cell-top">
                <span className="month-day-num">{day.getDate()}</span>
                {dayBookings.length > 0 && (
                  <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--ink-muted)' }}>
                    {dayBookings.length}
                  </span>
                )}
              </div>

              {visible.map((b) => {
                const grp = groupMap.get(b.groupId);
                return (
                  <div
                    key={`${iso}-${b.id}`}
                    className="month-event-chip"
                    style={{ background: grp?.color ?? '#C85A32' }}
                    title={`${b.startTime}–${b.endTime} ${b.title} (${b.spaceIds.map((s) => t.spaces[s].short).join(', ')})`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectBooking(b);
                    }}
                  >
                    {b.startTime} {b.title}
                  </div>
                );
              })}

              {extraCount > 0 && (
                <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--terracotta)' }}>
                  +{extraCount} {t.labels.more}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
