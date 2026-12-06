import React, { useRef, useState } from 'react';
import {
  Cloud,
  Download,
  Edit3,
  KeyRound,
  Plus,
  Repeat,
  RotateCcw,
  Trash2,
  Upload,
} from 'lucide-react';
import { Translations } from '../i18n/translations';
import { Booking, GroupDef, Language, SupabaseConfig } from '../types';
import { formatLongDate, timeToMinutes } from '../utils/dateUtils';

interface ManagementViewProps {
  t: Translations;
  lang: Language;
  bookings: Booking[];
  groups: GroupDef[];
  operatorPin: string;
  supabaseConfig: SupabaseConfig | null;
  onUpdatePin: (newPin: string) => void;
  onSaveSupabase: (cfg: SupabaseConfig | null) => void;
  onDeleteBooking: (id: string) => void;
  onEditBookingModal: (booking: Booking) => void;
  onAddGroup: (group: GroupDef) => void;
  onDeleteGroup: (id: string) => void;
  onExportJson: () => void;
  onImportJson: (file: File) => void;
  onResetDemo: () => void;
}

const PRESET_COLORS = [
  '#C85A32',
  '#3E7B52',
  '#D48A29',
  '#7D4E7D',
  '#2E6F8E',
  '#B84A58',
  '#6E7540',
  '#4B6584',
];

export const ManagementView: React.FC<ManagementViewProps> = ({
  t,
  lang,
  bookings,
  groups,
  operatorPin,
  supabaseConfig,
  onUpdatePin,
  onSaveSupabase,
  onDeleteBooking,
  onEditBookingModal,
  onAddGroup,
  onDeleteGroup,
  onExportJson,
  onImportJson,
  onResetDemo,
}) => {
  const [dateFilter, setDateFilter] = useState<string>('');
  const [newGroupName, setNewGroupName] = useState('');
  const [newGroupCategory, setNewGroupCategory] = useState('');
  const [newGroupColor, setNewGroupColor] = useState(PRESET_COLORS[0]);
  const [groupError, setGroupError] = useState<string | null>(null);

  const [pinInput, setPinInput] = useState(operatorPin);
  const [sbUrl, setSbUrl] = useState(supabaseConfig?.url ?? '');
  const [sbKey, setSbKey] = useState(supabaseConfig?.anonKey ?? '');

  const fileInputRef = useRef<HTMLInputElement>(null);
  const groupMap = new Map(groups.map((g) => [g.id, g]));

  const filteredBookings = bookings
    .filter((b) => (dateFilter ? b.date === dateFilter : true))
    .sort((a, b) => {
      if (a.date !== b.date) return b.date.localeCompare(a.date);
      return timeToMinutes(a.startTime) - timeToMinutes(b.startTime);
    });

  const handleCreateGroup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGroupName.trim()) return;
    onAddGroup({
      id: `grp-${Date.now().toString(36)}`,
      name: newGroupName.trim(),
      category: newGroupCategory.trim() || 'Comunità',
      color: newGroupColor,
    });
    setNewGroupName('');
    setNewGroupCategory('');
    setGroupError(null);
  };

  const handleTryDeleteGroup = (id: string) => {
    const inUse = bookings.some((b) => b.groupId === id);
    if (inUse) {
      setGroupError(t.manage.groupInUse);
      return;
    }
    if (window.confirm(t.manage.confirmDeleteGroup)) {
      setGroupError(null);
      onDeleteGroup(id);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div>
        <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>
          {t.manage.title}
        </h2>
        <p style={{ margin: '4px 0 0', color: 'var(--ink-secondary)', fontSize: '0.92rem' }}>
          {t.manage.subtitle}
        </p>
      </div>

      <div className="manage-grid-2col">
        {/* Left: Bookings list */}
        <div className="panel-card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', marginBottom: 14 }}>
            <div>
              <h3 className="panel-title">{t.manage.bookingsListTitle}</h3>
              <p className="panel-subtitle" style={{ marginBottom: 0 }}>
                {dateFilter ? formatLongDate(dateFilter, lang) : t.manage.allUpcoming}
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <input
                type="date"
                className="field-input"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                aria-label={t.manage.filterByDate}
                style={{ width: 155 }}
              />
              {dateFilter && (
                <button type="button" className="btn-secondary" onClick={() => setDateFilter('')}>
                  {t.actions.clearFilters}
                </button>
              )}
            </div>
          </div>

          {filteredBookings.length === 0 ? (
            <div className="empty-state-box">{t.status.noBookingsDay}</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxHeight: 540, overflowY: 'auto', paddingRight: 4 }}>
              {filteredBookings.map((b) => {
                const grp = groupMap.get(b.groupId);
                return (
                  <div
                    key={b.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 12,
                      padding: '12px 14px',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid var(--border-warm)',
                      background: 'var(--bg-page)',
                      flexWrap: 'wrap',
                    }}
                  >
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 4, flex: 1, minWidth: 200 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                        <span className="group-chip" style={{ background: grp?.color ?? '#C85A32' }}>
                          {grp?.name ?? b.groupId}
                        </span>
                        <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--ink-secondary)' }}>
                          {b.date} · {b.startTime}–{b.endTime}
                        </span>
                        {b.recurrence && b.recurrence.frequency !== 'none' && (
                          <span className="space-mini-pill">
                            <Repeat size={10} style={{ verticalAlign: '-1px', marginRight: 3 }} />
                            {t.manage.recurringBadge}
                          </span>
                        )}
                      </div>
                      <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>{b.title}</div>
                      <div className="space-pills-row">
                        {b.spaceIds.map((spId) => (
                          <span key={spId} className="space-mini-pill">
                            {t.spaces[spId]?.name ?? spId}
                          </span>
                        ))}
                      </div>
                      {(b.contactName || b.createdBy) && (
                        <div style={{ fontSize: '0.75rem', color: 'var(--ink-muted)', display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                          {b.contactName && (
                            <span>
                              {t.labels.contact}: <strong>{b.contactName}</strong>
                            </span>
                          )}
                          {b.createdBy && (
                            <span>
                              {t.operator.createdByLabel}: <strong>{b.createdBy}</strong>
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    <div style={{ display: 'flex', gap: 6 }}>
                      <button
                        type="button"
                        className="btn-secondary"
                        style={{ padding: '6px 12px' }}
                        onClick={() => onEditBookingModal(b)}
                      >
                        <Edit3 size={14} />
                        {t.actions.edit}
                      </button>
                      <button
                        type="button"
                        className="btn-danger"
                        style={{ padding: '6px 12px' }}
                        onClick={() => {
                          if (window.confirm(t.manage.confirmDeleteBooking)) {
                            onDeleteBooking(b.id);
                          }
                        }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right column: Groups, Operator PIN, Supabase, Backup */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {/* Groups manager */}
          <div className="panel-card">
            <h3 className="panel-title">{t.manage.groupsTitle}</h3>
            <p className="panel-subtitle">{t.manage.groupsSubtitle}</p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
              {groups.map((g) => (
                <div
                  key={g.id}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '6px 12px',
                    borderRadius: 'var(--radius-pill)',
                    border: '1px solid var(--border-warm)',
                    background: 'var(--bg-page)',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                  }}
                >
                  <span style={{ width: 10, height: 10, borderRadius: '50%', background: g.color }} />
                  <span>{g.name}</span>
                  <button
                    type="button"
                    onClick={() => handleTryDeleteGroup(g.id)}
                    style={{
                      border: 'none',
                      background: 'transparent',
                      color: 'var(--ink-muted)',
                      cursor: 'pointer',
                      padding: 0,
                      display: 'grid',
                      placeItems: 'center',
                    }}
                    title={t.actions.delete}
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              ))}
            </div>

            {groupError && (
              <div style={{ color: 'var(--danger)', fontSize: '0.82rem', fontWeight: 600, marginBottom: 10 }}>
                {groupError}
              </div>
            )}

            <form
              onSubmit={handleCreateGroup}
              style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}
            >
              <input
                type="text"
                className="field-input"
                style={{ flex: 2, minWidth: 150 }}
                placeholder={t.manage.newGroupName}
                value={newGroupName}
                onChange={(e) => setNewGroupName(e.target.value)}
              />
              <input
                type="text"
                className="field-input"
                style={{ flex: 1, minWidth: 130 }}
                placeholder={t.manage.newGroupCategory}
                value={newGroupCategory}
                onChange={(e) => setNewGroupCategory(e.target.value)}
              />
              <div style={{ display: 'flex', gap: 4 }}>
                {PRESET_COLORS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setNewGroupColor(c)}
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: '50%',
                      background: c,
                      border: newGroupColor === c ? '3px solid var(--ink-primary)' : '2px solid #fff',
                      cursor: 'pointer',
                    }}
                  />
                ))}
              </div>
              <button type="submit" className="btn-secondary">
                <Plus size={15} />
                {t.actions.addGroup}
              </button>
            </form>
          </div>

          {/* Operator PIN */}
          <div className="panel-card">
            <h3 className="panel-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <KeyRound size={18} color="var(--terracotta)" />
              {t.operator.changePinTitle}
            </h3>
            <p className="panel-subtitle">{t.operator.changePinDesc}</p>
            <div style={{ display: 'flex', gap: 10, alignItems: 'flex-end', flexWrap: 'wrap' }}>
              <div style={{ flex: 1, minWidth: 160 }}>
                <label className="field-label">{t.operator.newPinLabel}</label>
                <input
                  type="text"
                  className="field-input"
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                />
              </div>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  if (pinInput.trim()) onUpdatePin(pinInput.trim());
                }}
              >
                {t.operator.savePin}
              </button>
            </div>
          </div>

          {/* Supabase Cloud Sync */}
          <div className="panel-card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
              <h3 className="panel-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Cloud size={18} color="var(--terracotta)" />
                {t.manage.supabaseTitle}
              </h3>
              <span className={supabaseConfig ? 'space-badge-free' : 'space-mini-pill'}>
                {supabaseConfig ? t.manage.supabaseConnected : t.manage.supabaseLocalMode}
              </span>
            </div>
            <p className="panel-subtitle">{t.manage.supabaseDesc}</p>

            <div className="form-grid">
              <div>
                <label className="field-label">{t.manage.supabaseUrl}</label>
                <input
                  type="url"
                  className="field-input"
                  placeholder="https://xxxxx.supabase.co"
                  value={sbUrl}
                  onChange={(e) => setSbUrl(e.target.value)}
                />
              </div>
              <div>
                <label className="field-label">{t.manage.supabaseKey}</label>
                <input
                  type="password"
                  className="field-input"
                  placeholder="eyJhbGciOi..."
                  value={sbKey}
                  onChange={(e) => setSbKey(e.target.value)}
                />
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => {
                    if (sbUrl.trim() && sbKey.trim()) {
                      onSaveSupabase({ url: sbUrl.trim(), anonKey: sbKey.trim() });
                    }
                  }}
                >
                  {t.manage.supabaseSave}
                </button>
                {supabaseConfig && (
                  <button
                    type="button"
                    className="btn-danger"
                    onClick={() => {
                      setSbUrl('');
                      setSbKey('');
                      onSaveSupabase(null);
                    }}
                  >
                    {t.manage.supabaseDisconnect}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Data backup tools */}
          <div className="panel-card">
            <h3 className="panel-title">{t.manage.dataToolsTitle}</h3>
            <p className="panel-subtitle">{t.manage.dataToolsDesc}</p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button type="button" className="btn-secondary" onClick={onExportJson}>
                <Download size={15} />
                {t.actions.exportJson}
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload size={15} />
                {t.actions.importJson}
              </button>
              <button type="button" className="btn-ghost" onClick={onResetDemo}>
                <RotateCcw size={15} />
                {t.actions.resetDemo}
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json"
                style={{ display: 'none' }}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) onImportJson(file);
                  e.target.value = '';
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
