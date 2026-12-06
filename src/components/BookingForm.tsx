import React, { useMemo, useState } from 'react';
import { AlertTriangle, Check, Plus, Repeat } from 'lucide-react';
import { SPACES } from '../constants/spaces';
import { Translations } from '../i18n/translations';
import {
  Booking,
  GroupDef,
  Language,
  MonthlyRecurrenceMode,
  RecurrenceEndType,
  RecurrenceFrequency,
  RecurrenceRule,
  SpaceId,
} from '../types';
import {
  findBookingConflicts,
  formatISODate,
  formatWeekdayHeaders,
  parseISODate,
  timeToMinutes,
} from '../utils/dateUtils';
import { SpaceIcon } from './SpaceIcon';

const HOUR_OPTIONS = Array.from({ length: 18 }, (_, i) => String(i + 6).padStart(2, '0')); // 06..23
const MINUTE_OPTIONS = Array.from({ length: 12 }, (_, i) => String(i * 5).padStart(2, '0')); // 00..55
const MON_TO_SUN_JS_DAYS = [1, 2, 3, 4, 5, 6, 0];

const TimeSelect: React.FC<{ value: string; onChange: (val: string) => void }> = ({
  value,
  onChange,
}) => {
  const [hh, mm] = value.split(':');
  const safeH = HOUR_OPTIONS.includes(hh) ? hh : '16';
  const roundedMin = String(Math.round((Number(mm) || 0) / 5) * 5 % 60).padStart(2, '0');
  const safeM = MINUTE_OPTIONS.includes(roundedMin) ? roundedMin : '00';

  return (
    <div className="time-select-pair">
      <select
        className="field-select"
        value={safeH}
        onChange={(e) => onChange(`${e.target.value}:${safeM}`)}
      >
        {HOUR_OPTIONS.map((h) => (
          <option key={h} value={h}>
            {h}
          </option>
        ))}
      </select>
      <span style={{ fontWeight: 700, color: 'var(--ink-secondary)' }}>:</span>
      <select
        className="field-select"
        value={safeM}
        onChange={(e) => onChange(`${safeH}:${e.target.value}`)}
      >
        {MINUTE_OPTIONS.map((m) => (
          <option key={m} value={m}>
            {m}
          </option>
        ))}
      </select>
    </div>
  );
};

export interface BookingFormInitial {
  id?: string;
  date?: string;
  startTime?: string;
  endTime?: string;
  spaceIds?: SpaceId[];
  groupId?: string;
  title?: string;
  contactName?: string;
  contactPhone?: string;
  notes?: string;
  recurrence?: RecurrenceRule;
  createdBy?: string;
}

interface BookingFormProps {
  t: Translations;
  lang: Language;
  groups: GroupDef[];
  existingBookings: Booking[];
  operatorName: string;
  initial?: BookingFormInitial;
  onAddGroup: (group: GroupDef) => void;
  onSave: (booking: Booking, isEdit: boolean) => void;
  onCancel?: () => void;
}

const QUICK_COLORS = ['#C85A32', '#3E7B52', '#D48A29', '#7D4E7D', '#2E6F8E', '#B84A58'];

export const BookingForm: React.FC<BookingFormProps> = ({
  t,
  lang,
  groups,
  existingBookings,
  operatorName,
  initial,
  onAddGroup,
  onSave,
  onCancel,
}) => {
  const isEdit = Boolean(initial?.id);
  const initialGroup = groups.find((g) => g.id === initial?.groupId) ?? groups[0];

  const [date, setDate] = useState(initial?.date ?? formatISODate(new Date()));
  const [startTime, setStartTime] = useState(initial?.startTime ?? '16:00');
  const [endTime, setEndTime] = useState(initial?.endTime ?? '18:00');
  const [groupId, setGroupId] = useState(initialGroup?.id ?? '');
  const [groupQuery, setGroupQuery] = useState(initialGroup?.name ?? '');
  const [groupMenuOpen, setGroupMenuOpen] = useState(false);
  const [newGroupColor, setNewGroupColor] = useState(QUICK_COLORS[0]);

  const [spaceIds, setSpaceIds] = useState<SpaceId[]>(initial?.spaceIds ?? ['salone-grande']);
  const [title, setTitle] = useState(initial?.title ?? '');
  const [contactName, setContactName] = useState(initial?.contactName ?? '');
  const [contactPhone, setContactPhone] = useState(initial?.contactPhone ?? '');
  const [notes, setNotes] = useState(initial?.notes ?? '');

  const [frequency, setFrequency] = useState<RecurrenceFrequency>(
    initial?.recurrence?.frequency ?? 'none'
  );
  const [endType, setEndType] = useState<RecurrenceEndType>(
    initial?.recurrence?.endType ?? 'forever'
  );
  const [weekdays, setWeekdays] = useState<number[]>(() => {
    if (initial?.recurrence?.weekdays && initial.recurrence.weekdays.length > 0) {
      return initial.recurrence.weekdays;
    }
    return [parseISODate(initial?.date ?? formatISODate(new Date())).getDay()];
  });
  const [monthlyMode, setMonthlyMode] = useState<MonthlyRecurrenceMode>(
    initial?.recurrence?.monthlyMode ?? 'dayOfMonth'
  );
  const [count, setCount] = useState<number>(initial?.recurrence?.count ?? 4);
  const [untilDate, setUntilDate] = useState<string>(
    initial?.recurrence?.untilDate ?? formatISODate(new Date())
  );

  const weekdayLabels = useMemo(() => formatWeekdayHeaders(lang), [lang]);

  const toggleWeekday = (jsDay: number) => {
    setWeekdays((prev) => {
      if (prev.includes(jsDay)) {
        return prev.length > 1 ? prev.filter((d) => d !== jsDay) : prev;
      }
      return [...prev, jsDay];
    });
  };

  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const filteredGroups = useMemo(() => {
    const q = groupQuery.trim().toLowerCase();
    if (!q) return groups;
    return groups.filter((g) => g.name.toLowerCase().includes(q));
  }, [groups, groupQuery]);

  const exactGroupMatch = groups.some(
    (g) => g.name.trim().toLowerCase() === groupQuery.trim().toLowerCase()
  );

  const handleSelectGroup = (g: GroupDef) => {
    setGroupId(g.id);
    setGroupQuery(g.name);
    setGroupMenuOpen(false);
  };

  const handleCreateInlineGroup = () => {
    const cleanName = groupQuery.trim();
    if (!cleanName) return;
    const created: GroupDef = {
      id: `grp-${Date.now().toString(36)}`,
      name: cleanName,
      category: 'Comunità',
      color: newGroupColor,
    };
    onAddGroup(created);
    setGroupId(created.id);
    setGroupQuery(created.name);
    setGroupMenuOpen(false);
  };

  const toggleSpace = (id: SpaceId) => {
    setSpaceIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const selectAllSpaces = () => {
    setSpaceIds(SPACES.map((s) => s.id));
  };

  const conflicts = useMemo(() => {
    if (spaceIds.length === 0 || timeToMinutes(endTime) <= timeToMinutes(startTime)) {
      return [];
    }
    return findBookingConflicts(existingBookings, {
      id: initial?.id,
      date,
      startTime,
      endTime,
      spaceIds,
    });
  }, [existingBookings, initial?.id, date, startTime, endTime, spaceIds]);

  const groupMap = new Map(groups.map((g) => [g.id, g]));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setErrorMsg(t.form.validationTitle);
      return;
    }

    let resolvedGroupId = groupId;
    const matchedByName = groups.find(
      (g) => g.name.trim().toLowerCase() === groupQuery.trim().toLowerCase()
    );
    if (matchedByName) {
      resolvedGroupId = matchedByName.id;
    } else if (!resolvedGroupId || !groupMap.has(resolvedGroupId)) {
      if (groupQuery.trim()) {
        const created: GroupDef = {
          id: `grp-${Date.now().toString(36)}`,
          name: groupQuery.trim(),
          category: 'Comunità',
          color: newGroupColor,
        };
        onAddGroup(created);
        resolvedGroupId = created.id;
      } else {
        setErrorMsg(t.form.validationGroup);
        return;
      }
    }

    if (spaceIds.length === 0) {
      setErrorMsg(t.form.validationSpace);
      return;
    }
    if (timeToMinutes(endTime) <= timeToMinutes(startTime)) {
      setErrorMsg(t.form.validationTime);
      return;
    }

    setErrorMsg(null);
    const nowIso = new Date().toISOString();

    const recurrence: RecurrenceRule | undefined =
      frequency === 'none'
        ? undefined
        : {
            frequency,
            endType,
            weekdays:
              frequency === 'weekly' || frequency === 'biweekly' ? weekdays : undefined,
            monthlyMode: frequency === 'monthly' ? monthlyMode : undefined,
            count: endType === 'count' ? Math.max(2, count) : undefined,
            untilDate: endType === 'until' ? untilDate : undefined,
          };

    const booking: Booking = {
      id: isEdit && initial?.id ? initial.id : `bk-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      date,
      startTime,
      endTime,
      spaceIds,
      groupId: resolvedGroupId,
      title: title.trim(),
      contactName: contactName.trim() || undefined,
      contactPhone: contactPhone.trim() || undefined,
      notes: notes.trim() || undefined,
      recurrence,
      createdBy: operatorName || initial?.createdBy || undefined,
      createdAt: nowIso,
    };

    onSave(booking, isEdit);
  };

  return (
    <form className="form-grid" onSubmit={handleSubmit}>
      <div>
        <label className="field-label">{t.form.activityTitle}</label>
        <input
          type="text"
          className="field-input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder={t.form.activityPlaceholder}
        />
      </div>

      {/* Group Combobox */}
      <div style={{ position: 'relative' }}>
        <label className="field-label">{t.form.group}</label>
        <input
          type="text"
          className="field-input"
          value={groupQuery}
          onFocus={() => setGroupMenuOpen(true)}
          onChange={(e) => {
            setGroupQuery(e.target.value);
            setGroupMenuOpen(true);
            const exact = groups.find(
              (g) => g.name.toLowerCase() === e.target.value.trim().toLowerCase()
            );
            setGroupId(exact ? exact.id : '');
          }}
          placeholder={t.form.groupSearchPlaceholder}
        />

        {groupMenuOpen && (
          <div className="combobox-dropdown">
            {filteredGroups.map((g) => (
              <button
                key={g.id}
                type="button"
                className={`combobox-item ${g.id === groupId ? 'active' : ''}`}
                onClick={() => handleSelectGroup(g)}
              >
                <span className="color-dot" style={{ background: g.color }} />
                <span style={{ flex: 1, textAlign: 'left' }}>{g.name}</span>
                <span style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>{g.category}</span>
              </button>
            ))}

            {groupQuery.trim() && !exactGroupMatch && (
              <div className="combobox-create-box">
                <div style={{ display: 'flex', gap: 5, alignItems: 'center', marginBottom: 6 }}>
                  {QUICK_COLORS.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setNewGroupColor(c)}
                      style={{
                        width: 20,
                        height: 20,
                        borderRadius: '50%',
                        background: c,
                        border: newGroupColor === c ? '2px solid var(--ink-primary)' : '1px solid #fff',
                        cursor: 'pointer',
                      }}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  className="btn-secondary"
                  style={{ width: '100%', justifyContent: 'center' }}
                  onClick={handleCreateInlineGroup}
                >
                  <Plus size={14} />
                  {t.form.createGroupInline}: "{groupQuery.trim()}"
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="form-row-3">
        <div>
          <label className="field-label">{t.form.date}</label>
          <input
            type="date"
            className="field-input"
            value={date}
            onChange={(e) => {
              const newDate = e.target.value;
              setDate(newDate);
              if (frequency === 'none' && newDate) {
                setWeekdays([parseISODate(newDate).getDay()]);
              }
            }}
          />
        </div>
        <div>
          <label className="field-label">{t.form.startTime}</label>
          <TimeSelect value={startTime} onChange={setStartTime} />
        </div>
        <div>
          <label className="field-label">{t.form.endTime}</label>
          <TimeSelect value={endTime} onChange={setEndTime} />
        </div>
      </div>

      {/* Recurrence */}
      <div className="recurrence-box">
        <div className="form-row-2">
          <div>
            <label className="field-label" style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <Repeat size={13} />
              {t.form.recurrenceLabel}
            </label>
            <select
              className="field-select"
              value={frequency}
              onChange={(e) => setFrequency(e.target.value as RecurrenceFrequency)}
            >
              <option value="none">{t.form.freqNone}</option>
              <option value="daily">{t.form.freqDaily}</option>
              <option value="weekly">{t.form.freqWeekly}</option>
              <option value="biweekly">{t.form.freqBiweekly}</option>
              <option value="monthly">{t.form.freqMonthly}</option>
              <option value="yearly">{t.form.freqYearly}</option>
            </select>
          </div>

          {frequency !== 'none' && (
            <div>
              <label className="field-label">{t.form.endTypeLabel}</label>
              <select
                className="field-select"
                value={endType}
                onChange={(e) => setEndType(e.target.value as RecurrenceEndType)}
              >
                <option value="forever">{t.form.endForever}</option>
                <option value="count">{t.form.endCount}</option>
                <option value="until">{t.form.endUntil}</option>
              </select>
            </div>
          )}
        </div>

        {(frequency === 'weekly' || frequency === 'biweekly') && (
          <div style={{ marginTop: 10 }}>
            <label className="field-label">{t.form.weekdaysLabel}</label>
            <div className="weekday-pills-row">
              {MON_TO_SUN_JS_DAYS.map((jsDay, idx) => {
                const active = weekdays.includes(jsDay);
                return (
                  <button
                    key={jsDay}
                    type="button"
                    className={`weekday-pill-btn ${active ? 'active' : ''}`}
                    onClick={() => toggleWeekday(jsDay)}
                  >
                    {weekdayLabels[idx]}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {frequency === 'monthly' && (
          <div style={{ marginTop: 10 }}>
            <select
              className="field-select"
              value={monthlyMode}
              onChange={(e) => setMonthlyMode(e.target.value as MonthlyRecurrenceMode)}
            >
              <option value="dayOfMonth">{t.form.monthlySameDay}</option>
              <option value="weekdayOfMonth">{t.form.monthlySameWeekday}</option>
            </select>
          </div>
        )}

        {frequency !== 'none' && endType === 'count' && (
          <div style={{ marginTop: 10 }}>
            <label className="field-label">{t.form.occurrencesCount}</label>
            <input
              type="number"
              min={2}
              max={365}
              className="field-input"
              style={{ width: 120 }}
              value={count}
              onChange={(e) => setCount(Number(e.target.value) || 2)}
            />
          </div>
        )}

        {frequency !== 'none' && endType === 'until' && (
          <div style={{ marginTop: 10 }}>
            <label className="field-label">{t.form.untilDate}</label>
            <input
              type="date"
              className="field-input"
              style={{ width: 180 }}
              value={untilDate}
              onChange={(e) => setUntilDate(e.target.value)}
            />
          </div>
        )}
      </div>

      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 6, flexWrap: 'wrap' }}>
          <label className="field-label" style={{ marginBottom: 0 }}>
            {t.form.spaces}
          </label>
          <div style={{ display: 'flex', gap: 6 }}>
            <button type="button" className="btn-ghost" style={{ fontSize: '0.74rem', padding: '3px 8px' }} onClick={selectAllSpaces}>
              {t.actions.selectAllSpaces}
            </button>
          </div>
        </div>

        <div className="spaces-selector-grid">
          {SPACES.map((space) => {
            const selected = spaceIds.includes(space.id);
            const info = t.spaces[space.id];
            return (
              <button
                key={space.id}
                type="button"
                className={`space-check-chip ${selected ? 'selected' : ''}`}
                onClick={() => toggleSpace(space.id)}
              >
                <SpaceIcon
                  iconName={space.iconName}
                  size={15}
                  color={selected ? 'var(--terracotta)' : space.accentColor}
                />
                <span style={{ flex: 1, textAlign: 'left' }}>{info.name}</span>
                {selected && <Check size={14} />}
              </button>
            );
          })}
        </div>
      </div>

      {conflicts.length > 0 && (
        <div className="conflict-alert">
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700 }}>
            <AlertTriangle size={16} />
            <span>{t.status.conflictTitle}</span>
          </div>
          <p style={{ margin: '4px 0 0' }}>{t.status.conflictDesc}</p>
          <ul>
            {conflicts.map((c, idx) => {
              const grp = groupMap.get(c.existingBooking.groupId);
              return (
                <li key={`${c.spaceId}-${c.existingBooking.id}-${idx}`}>
                  <strong>{t.spaces[c.spaceId].name}</strong>: {c.existingBooking.startTime}–
                  {c.existingBooking.endTime} · {c.existingBooking.title} ({grp?.name ?? ''})
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <div className="form-row-2">
        <div>
          <label className="field-label">{t.form.contactName}</label>
          <input
            type="text"
            className="field-input"
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            placeholder={t.form.contactPlaceholder}
          />
        </div>
        <div>
          <label className="field-label">{t.form.contactPhone}</label>
          <input
            type="text"
            className="field-input"
            value={contactPhone}
            onChange={(e) => setContactPhone(e.target.value)}
            placeholder="333 ..."
          />
        </div>
      </div>

      <div>
        <label className="field-label">{t.form.notes}</label>
        <textarea
          rows={2}
          className="field-textarea"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder={t.form.notesPlaceholder}
        />
      </div>

      {errorMsg && (
        <div style={{ color: 'var(--danger)', fontSize: '0.84rem', fontWeight: 600 }}>
          {errorMsg}
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 4 }}>
        {onCancel && (
          <button type="button" className="btn-secondary" onClick={onCancel}>
            {t.actions.cancel}
          </button>
        )}
        <button type="submit" className="btn-primary">
          {conflicts.length > 0 ? t.form.saveAnyway : t.actions.save}
        </button>
      </div>
    </form>
  );
};
