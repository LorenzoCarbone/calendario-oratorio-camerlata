import React from 'react';
import { Filter } from 'lucide-react';
import { SPACES } from '../constants/spaces';
import { Translations } from '../i18n/translations';
import { Booking, CalendarViewMode, GroupDef, Language, SpaceId } from '../types';
import { formatLongDate, getOccurrencesForDate } from '../utils/dateUtils';
import { SpaceIcon } from './SpaceIcon';

interface LiveStatusStripProps {
  t: Translations;
  lang: Language;
  viewMode: CalendarViewMode;
  selectedDateIso: string;
  bookings: Booking[];
  groups: GroupDef[];
  selectedSpaceFilter: SpaceId | 'all';
  onSelectSpaceFilter: (spaceId: SpaceId | 'all') => void;
}

export const LiveStatusStrip: React.FC<LiveStatusStripProps> = ({
  t,
  lang,
  viewMode,
  selectedDateIso,
  bookings,
  groups,
  selectedSpaceFilter,
  onSelectSpaceFilter,
}) => {
  const groupMap = new Map(groups.map((g) => [g.id, g]));

  // In Week or Month view: show clean space filter pills (no confusing day status)
  if (viewMode !== 'day') {
    return (
      <section className="status-strip" aria-label={t.filters.filterBySpaceTitle}>
        <div className="status-strip-header" style={{ marginBottom: 10 }}>
          <div className="status-strip-title">
            <Filter size={15} color="var(--terracotta)" />
            <span>{t.filters.filterBySpaceTitle}</span>
          </div>
          {selectedSpaceFilter !== 'all' && (
            <button
              type="button"
              className="btn-ghost"
              style={{ padding: '2px 8px', fontSize: '0.78rem' }}
              onClick={() => onSelectSpaceFilter('all')}
            >
              {t.actions.clearFilters}
            </button>
          )}
        </div>

        <div className="filter-pills-wrap">
          <button
            type="button"
            className={`space-filter-pill ${selectedSpaceFilter === 'all' ? 'selected' : ''}`}
            onClick={() => onSelectSpaceFilter('all')}
          >
            {t.filters.allSpaces}
          </button>
          {SPACES.map((space) => {
            const isSelected = selectedSpaceFilter === space.id;
            return (
              <button
                key={space.id}
                type="button"
                className={`space-filter-pill ${isSelected ? 'selected' : ''}`}
                onClick={() => onSelectSpaceFilter(isSelected ? 'all' : space.id)}
              >
                <SpaceIcon
                  iconName={space.iconName}
                  size={14}
                  color={isSelected ? 'var(--terracotta)' : space.accentColor}
                />
                <span>{t.spaces[space.id].name}</span>
              </button>
            );
          })}
        </div>
      </section>
    );
  }

  // In Day view: show status of spaces on the viewed day + click to filter
  const dayBookings = getOccurrencesForDate(bookings, selectedDateIso);
  const occupiedSpaceSet = new Set<SpaceId>();
  dayBookings.forEach((b) => b.spaceIds.forEach((id) => occupiedSpaceSet.add(id)));

  return (
    <section className="status-strip" data-tour="status-strip" aria-label={t.status.viewedDayTitle}>
      <div className="status-strip-header">
        <div className="status-strip-title">
          <span className="live-dot" />
          <span>
            {t.status.viewedDayTitle}:{' '}
            <span style={{ textTransform: 'capitalize', color: 'var(--terracotta)' }}>
              {formatLongDate(selectedDateIso, lang)}
            </span>
          </span>
        </div>
        <div className="status-summary-counts">
          <span>
            <strong>{occupiedSpaceSet.size}</strong>/{SPACES.length} {t.status.spacesOccupiedDay}
          </span>
          <span>·</span>
          <span>
            <strong>{dayBookings.length}</strong> {t.status.totalBookingsDay}
          </span>
        </div>
      </div>

      <div className="space-status-grid">
        {SPACES.map((space) => {
          const spaceBookings = dayBookings.filter((b) => b.spaceIds.includes(space.id));
          const isOccupied = spaceBookings.length > 0;
          const isSelected = selectedSpaceFilter === space.id;
          const spaceLabel = t.spaces[space.id];

          let detailText = t.status.freeAllDay;
          if (spaceBookings.length === 1) {
            const b = spaceBookings[0];
            const grp = groupMap.get(b.groupId);
            detailText = `${b.startTime}–${b.endTime} · ${grp?.name ?? b.title}`;
          } else if (spaceBookings.length > 1) {
            detailText = `${spaceBookings.length} ${t.labels.bookingsCount} (${spaceBookings[0].startTime}–${spaceBookings[spaceBookings.length - 1].endTime})`;
          }

          return (
            <button
              key={space.id}
              type="button"
              className={`space-status-card ${isSelected ? 'selected' : ''}`}
              onClick={() => onSelectSpaceFilter(isSelected ? 'all' : space.id)}
              title={spaceLabel.name}
            >
              <div className="space-status-top">
                <span className="space-status-name">
                  <SpaceIcon iconName={space.iconName} size={15} color={space.accentColor} />
                  <span>{spaceLabel.short}</span>
                </span>
                {isOccupied ? (
                  <span className="space-badge-busy">{t.status.occupiedDay}</span>
                ) : (
                  <span className="space-badge-free">{t.status.freeDay}</span>
                )}
              </div>
              <div className="space-status-detail">{detailText}</div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
