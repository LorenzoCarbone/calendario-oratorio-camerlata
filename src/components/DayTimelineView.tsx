import React from 'react';
import { Clock, MapPin, Phone, Plus, Repeat, User } from 'lucide-react';
import { SPACES } from '../constants/spaces';
import { Translations } from '../i18n/translations';
import { Booking, BookingOccurrence, GroupDef, SpaceId } from '../types';
import { getOccurrencesForDate, timeToMinutes } from '../utils/dateUtils';
import { SpaceIcon } from './SpaceIcon';

interface DayTimelineViewProps {
  t: Translations;
  dateIso: string;
  bookings: Booking[];
  groups: GroupDef[];
  selectedSpaceFilter: SpaceId | 'all';
  isOperator: boolean;
  onSelectBooking: (booking: BookingOccurrence) => void;
  onQuickSlotClick: (spaceId: SpaceId, startHour: number) => void;
}

const START_HOUR = 8;
const END_HOUR = 23;
const TOTAL_HOURS = END_HOUR - START_HOUR;
const HOURS = Array.from({ length: TOTAL_HOURS }, (_, i) => START_HOUR + i);

export const DayTimelineView: React.FC<DayTimelineViewProps> = ({
  t,
  dateIso,
  bookings,
  groups,
  selectedSpaceFilter,
  isOperator,
  onSelectBooking,
  onQuickSlotClick,
}) => {
  const groupMap = new Map(groups.map((g) => [g.id, g]));
  const dayBookings = getOccurrencesForDate(bookings, dateIso);

  const visibleSpaces =
    selectedSpaceFilter === 'all' ? SPACES : SPACES.filter((s) => s.id === selectedSpaceFilter);

  const minTimeline = START_HOUR * 60;
  const maxTimeline = END_HOUR * 60;
  const spanMinutes = maxTimeline - minTimeline;

  return (
    <div className="day-layout">
      {/* Desktop Timeline */}
      <div className="timeline-card desktop-only-timeline">
        <div className="timeline-scroll">
          <div className="timeline-grid">
            <div className="timeline-header-row">
              <div className="timeline-corner">{t.labels.space}</div>
              <div className="timeline-hours-track">
                {HOURS.map((h) => (
                  <div key={h} className="timeline-hour-cell">
                    {String(h).padStart(2, '0')}:00
                  </div>
                ))}
              </div>
            </div>

            {visibleSpaces.map((space) => {
              const spaceInfo = t.spaces[space.id];
              const spaceBookings = dayBookings.filter((b) => b.spaceIds.includes(space.id));

              return (
                <div key={space.id} className="timeline-space-row">
                  <div
                    className={`timeline-space-label ${space.parentGroup ? 'is-subspace' : ''}`}
                  >
                    <div className="space-label-main">
                      <SpaceIcon iconName={space.iconName} size={16} color={space.accentColor} />
                      <span>{spaceInfo.name}</span>
                    </div>
                    <div className="space-label-meta">
                      <span>{spaceInfo.area}</span>
                      {space.capacity && (
                        <>
                          <span>·</span>
                          <span>
                            {space.capacity} {t.labels.people}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="timeline-track">
                    {HOURS.map((h) => (
                      <div
                        key={h}
                        className={`timeline-slot-bg ${isOperator ? 'clickable' : ''}`}
                        title={
                          isOperator
                            ? `${spaceInfo.name} · ${String(h).padStart(2, '0')}:00`
                            : undefined
                        }
                        onClick={() => {
                          if (isOperator) onQuickSlotClick(space.id, h);
                        }}
                      />
                    ))}

                    {spaceBookings.map((booking) => {
                      const grp = groupMap.get(booking.groupId);
                      const startMin = Math.max(minTimeline, timeToMinutes(booking.startTime));
                      const endMin = Math.min(maxTimeline, timeToMinutes(booking.endTime));
                      if (endMin <= startMin) return null;

                      const leftPct = ((startMin - minTimeline) / spanMinutes) * 100;
                      const widthPct = Math.max(3, ((endMin - startMin) / spanMinutes) * 100);

                      return (
                        <button
                          key={`${space.id}-${booking.id}`}
                          type="button"
                          className="timeline-booking-block"
                          style={{
                            left: `${leftPct}%`,
                            width: `${widthPct}%`,
                            background: grp?.color ?? '#C85A32',
                          }}
                          onClick={() => onSelectBooking(booking)}
                          title={`${booking.startTime}–${booking.endTime} · ${booking.title} (${grp?.name ?? ''})`}
                        >
                          <span className="block-time">
                            {booking.startTime}–{booking.endTime}
                          </span>
                          <span className="block-title">{booking.title}</span>
                          {grp && <span className="block-group">{grp.name}</span>}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile Space-by-Space Cards */}
      <div className="mobile-only-day-cards">
        {visibleSpaces.map((space) => {
          const spaceInfo = t.spaces[space.id];
          const spaceBookings = dayBookings.filter((b) => b.spaceIds.includes(space.id));
          return (
            <div key={space.id} className="mobile-space-card">
              <div className="mobile-space-card-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <SpaceIcon iconName={space.iconName} size={17} color={space.accentColor} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>
                      {space.parentGroup ? `${t.aulaStudioGroup} · ${spaceInfo.name}` : spaceInfo.name}
                    </div>
                    <div style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>{spaceInfo.area}</div>
                  </div>
                </div>
                {isOperator && (
                  <button
                    type="button"
                    className="btn-ghost"
                    style={{ padding: '4px 10px', fontSize: '0.78rem' }}
                    onClick={() => onQuickSlotClick(space.id, 16)}
                  >
                    <Plus size={14} />
                  </button>
                )}
              </div>

              {spaceBookings.length === 0 ? (
                <div style={{ fontSize: '0.82rem', color: 'var(--sage)', fontWeight: 600 }}>
                  {t.status.freeAllDay}
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {spaceBookings.map((b) => {
                    const grp = groupMap.get(b.groupId);
                    return (
                      <div
                        key={b.id}
                        className="week-booking-pill"
                        style={{ borderLeftColor: grp?.color ?? '#C85A32' }}
                        onClick={() => onSelectBooking(b)}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.76rem', fontWeight: 700, color: 'var(--ink-secondary)' }}>
                          <span>
                            {b.startTime} – {b.endTime}
                          </span>
                          <span style={{ color: grp?.color ?? '#C85A32' }}>{grp?.name}</span>
                        </div>
                        <div style={{ fontWeight: 700, fontSize: '0.9rem', marginTop: 2 }}>{b.title}</div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Right Summary Panel */}
      <aside className="day-summary-card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <h3 className="day-summary-title">
            {dayBookings.length} {t.labels.bookingsCount}
          </h3>
          {isOperator && (
            <button
              type="button"
              className="btn-ghost"
              onClick={() =>
                onQuickSlotClick(
                  selectedSpaceFilter === 'all' ? 'salone-grande' : selectedSpaceFilter,
                  16
                )
              }
            >
              <Plus size={15} />
              {t.actions.newBooking}
            </button>
          )}
        </div>

        {dayBookings.length === 0 ? (
          <div className="empty-state-box">
            <p style={{ margin: '0 0 6px', fontWeight: 700, color: 'var(--ink-primary)' }}>
              {t.status.noBookingsDay}
            </p>
            <p style={{ margin: 0, fontSize: '0.82rem' }}>
              {isOperator ? t.status.noBookingsHint : t.status.noBookingsHintReadOnly}
            </p>
          </div>
        ) : (
          dayBookings.map((b) => {
            const grp = groupMap.get(b.groupId);
            return (
              <div
                key={b.id}
                className="booking-card-item"
                onClick={() => onSelectBooking(b)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') onSelectBooking(b);
                }}
              >
                <div className="booking-card-top">
                  <span className="group-chip" style={{ background: grp?.color ?? '#C85A32' }}>
                    {grp?.name ?? b.groupId}
                  </span>
                  <span className="booking-time-pill">
                    <Clock size={12} style={{ verticalAlign: '-2px', marginRight: 4 }} />
                    {b.startTime} – {b.endTime}
                  </span>
                </div>

                <div className="booking-card-title" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span>{b.title}</span>
                  {b.recurrence && b.recurrence.frequency !== 'none' && (
                    <Repeat size={13} color="var(--ink-muted)" />
                  )}
                </div>

                <div className="space-pills-row">
                  {b.spaceIds.map((spId) => (
                    <span key={spId} className="space-mini-pill">
                      <MapPin size={10} style={{ verticalAlign: '-1px', marginRight: 3 }} />
                      {t.spaces[spId].name}
                    </span>
                  ))}
                </div>

                {(b.contactName || b.contactPhone) && (
                  <div style={{ fontSize: '0.76rem', color: 'var(--ink-secondary)', display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    {b.contactName && (
                      <span>
                        <User size={12} style={{ verticalAlign: '-2px', marginRight: 3 }} />
                        {b.contactName}
                      </span>
                    )}
                    {b.contactPhone && (
                      <span>
                        <Phone size={12} style={{ verticalAlign: '-2px', marginRight: 3 }} />
                        {b.contactPhone}
                      </span>
                    )}
                  </div>
                )}

                {b.notes && (
                  <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)', fontStyle: 'italic' }}>
                    {b.notes}
                  </div>
                )}
              </div>
            );
          })
        )}
      </aside>
    </div>
  );
};
