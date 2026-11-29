import React from 'react';
import { Translations } from '../i18n/translations';
import { Booking, BookingOccurrence, GroupDef, Language } from '../types';
import { formatISODate, formatShortDay, getOccurrencesForDate, getWeekDays } from '../utils/dateUtils';

interface WeekViewProps {
  t: Translations;
  lang: Language;
  anchorDate: Date;
  bookings: Booking[];
  groups: GroupDef[];
  onSelectDay: (iso: string) => void;
  onSelectBooking: (booking: BookingOccurrence) => void;
}

export const WeekView: React.FC<WeekViewProps> = ({
  t,
  lang,
  anchorDate,
  bookings,
  groups,
  onSelectDay,
  onSelectBooking,
}) => {
  const days = getWeekDays(anchorDate);
  const todayIso = formatISODate(new Date());
  const groupMap = new Map(groups.map((g) => [g.id, g]));

  return (
    <div className="week-grid">
      {days.map((day) => {
        const iso = formatISODate(day);
        const isToday = iso === todayIso;
        const { weekday, dayNum, monthShort } = formatShortDay(day, lang);
        const dayBookings = getOccurrencesForDate(bookings, iso);

        return (
          <div key={iso} className={`week-day-col ${isToday ? 'is-today' : ''}`}>
            <div className="week-day-header" onClick={() => onSelectDay(iso)}>
              <div>
                <div className="week-day-name">{weekday}</div>
                <div style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>{monthShort}</div>
              </div>
              <div className="week-day-num">{dayNum}</div>
            </div>

            <div className="week-day-body">
              {dayBookings.length === 0 ? (
                <div
                  style={{
                    fontSize: '0.76rem',
                    color: 'var(--ink-muted)',
                    textAlign: 'center',
                    marginTop: 16,
                  }}
                >
                  {t.status.freeAllDay}
                </div>
              ) : (
                dayBookings.map((b) => {
                  const grp = groupMap.get(b.groupId);
                  return (
                    <div
                      key={`${iso}-${b.id}`}
                      className="week-booking-pill"
                      style={{ borderLeftColor: grp?.color ?? '#C85A32' }}
                      onClick={() => onSelectBooking(b)}
                    >
                      <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--ink-secondary)' }}>
                        {b.startTime}–{b.endTime}
                      </div>
                      <div style={{ fontSize: '0.84rem', fontWeight: 700, margin: '2px 0' }}>
                        {b.title}
                      </div>
                      <div style={{ fontSize: '0.72rem', fontWeight: 600, color: grp?.color ?? '#C85A32' }}>
                        {grp?.name}
                      </div>
                      <div className="space-pills-row" style={{ marginTop: 5 }}>
                        {b.spaceIds.map((spId) => (
                          <span key={spId} className="space-mini-pill">
                            {t.spaces[spId].short}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
