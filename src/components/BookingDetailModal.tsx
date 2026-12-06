import React from 'react';
import { Calendar, Clock, Edit3, MapPin, Phone, Repeat, Trash2, User, X } from 'lucide-react';
import { Translations } from '../i18n/translations';
import { Booking, GroupDef, Language } from '../types';
import { formatLongDate } from '../utils/dateUtils';

interface BookingDetailModalProps {
  t: Translations;
  lang: Language;
  booking: Booking;
  displayDate?: string;
  group?: GroupDef;
  isOperator: boolean;
  onClose: () => void;
  onEdit: (booking: Booking) => void;
  onDelete: (id: string) => void;
}

export const BookingDetailModal: React.FC<BookingDetailModalProps> = ({
  t,
  lang,
  booking,
  displayDate,
  group,
  isOperator,
  onClose,
  onEdit,
  onDelete,
}) => {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
              <span className="group-chip" style={{ background: group?.color ?? '#C85A32' }}>
                {group?.name ?? booking.groupId}
              </span>
              {booking.recurrence && booking.recurrence.frequency !== 'none' && (
                <span className="space-mini-pill">
                  <Repeat size={11} style={{ verticalAlign: '-1px', marginRight: 4 }} />
                  {t.manage.recurringBadge}
                </span>
              )}
            </div>
            <h2 style={{ margin: '4px 0 0', fontFamily: 'var(--font-display)', fontSize: '1.35rem' }}>
              {booking.title}
            </h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label={t.actions.close}>
            <X size={20} />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: '0.92rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--ink-secondary)' }}>
            <Calendar size={17} color="var(--terracotta)" />
            <span style={{ textTransform: 'capitalize', fontWeight: 600 }}>
              {formatLongDate(displayDate || booking.date, lang)}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--ink-secondary)' }}>
            <Clock size={17} color="var(--terracotta)" />
            <span style={{ fontWeight: 700, color: 'var(--ink-primary)' }}>
              {booking.startTime} – {booking.endTime}
            </span>
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6, fontWeight: 700, fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
              <MapPin size={16} color="var(--terracotta)" />
              <span>{t.labels.space}</span>
            </div>
            <div className="space-pills-row">
              {booking.spaceIds.map((spId) => (
                <span key={spId} className="space-mini-pill" style={{ fontSize: '0.82rem', padding: '4px 10px' }}>
                  {t.spaces[spId].name}
                </span>
              ))}
            </div>
          </div>

          {(booking.contactName || booking.contactPhone) && (
            <div
              style={{
                background: 'var(--bg-page)',
                padding: '10px 14px',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-warm)',
                display: 'flex',
                gap: 16,
                flexWrap: 'wrap',
              }}
            >
              {booking.contactName && (
                <span>
                  <User size={14} style={{ verticalAlign: '-2px', marginRight: 5 }} />
                  {t.labels.contact}: <strong>{booking.contactName}</strong>
                </span>
              )}
              {booking.contactPhone && (
                <span>
                  <Phone size={14} style={{ verticalAlign: '-2px', marginRight: 5 }} />
                  {booking.contactPhone}
                </span>
              )}
            </div>
          )}

          {booking.notes && (
            <div
              style={{
                background: 'var(--ochre-soft)',
                padding: '10px 14px',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.86rem',
                color: 'var(--ink-primary)',
              }}
            >
              <strong>{t.labels.notes}:</strong> {booking.notes}
            </div>
          )}

          {booking.createdBy && (
            <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
              {t.operator.createdByLabel}: <strong>{booking.createdBy}</strong>
            </div>
          )}
        </div>

        <div style={{ display: 'flex', justifyContent: isOperator ? 'space-between' : 'flex-end', marginTop: 22, gap: 10 }}>
          {isOperator && (
            <button
              type="button"
              className="btn-danger"
              onClick={() => {
                if (window.confirm(t.manage.confirmDeleteBooking)) {
                  onDelete(booking.id);
                }
              }}
            >
              <Trash2 size={15} />
              {t.actions.delete}
            </button>
          )}

          <div style={{ display: 'flex', gap: 10 }}>
            <button type="button" className="btn-secondary" onClick={onClose}>
              {t.actions.close}
            </button>
            {isOperator && (
              <button type="button" className="btn-primary" onClick={() => onEdit(booking)}>
                <Edit3 size={15} />
                {t.actions.edit}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
