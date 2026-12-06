import { Booking, BookingOccurrence, Language, SpaceConflict, SpaceId } from '../types';

const LOCALE_MAP: Record<Language, string> = {
  it: 'it-IT',
  en: 'en-GB',
  fr: 'fr-FR',
  es: 'es-ES',
  fil: 'fil-PH',
  si: 'si-LK',
  tr: 'tr-TR',
  ar: 'ar-SA',
};

export function formatISODate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function parseISODate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

export function addDays(date: Date, days: number): Date {
  const copy = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  copy.setDate(copy.getDate() + days);
  return copy;
}

export function addMonths(date: Date, months: number): Date {
  return new Date(date.getFullYear(), date.getMonth() + months, 1);
}

export function startOfWeek(date: Date): Date {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const day = d.getDay();
  const diff = day === 0 ? -6 : 1 - day; // Monday first
  d.setDate(d.getDate() + diff);
  return d;
}

export function getWeekDays(date: Date): Date[] {
  const start = startOfWeek(date);
  return Array.from({ length: 7 }, (_, i) => addDays(start, i));
}

export function getMonthGrid(date: Date): Date[] {
  const firstOfMonth = new Date(date.getFullYear(), date.getMonth(), 1);
  const gridStart = startOfWeek(firstOfMonth);
  return Array.from({ length: 42 }, (_, i) => addDays(gridStart, i));
}

export function timeToMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return (h || 0) * 60 + (m || 0);
}

export function timesOverlap(startA: string, endA: string, startB: string, endB: string): boolean {
  const a1 = timeToMinutes(startA);
  const a2 = timeToMinutes(endA);
  const b1 = timeToMinutes(startB);
  const b2 = timeToMinutes(endB);
  return a1 < b2 && b1 < a2;
}

function getWeekdayOrdinalInMonth(d: Date): number {
  return Math.floor((d.getDate() - 1) / 7) + 1; // 1..5
}

function isLastWeekdayInMonth(d: Date): boolean {
  const nextWeek = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 7);
  return nextWeek.getMonth() !== d.getMonth();
}

export function doesBookingOccurOnDate(booking: Booking, targetIso: string): boolean {
  if (targetIso < booking.date) return false;
  if (targetIso === booking.date) return true;

  const rec = booking.recurrence;
  if (!rec || rec.frequency === 'none') return false;

  if (rec.endType === 'until' && rec.untilDate && targetIso > rec.untilDate) {
    return false;
  }

  const start = parseISODate(booking.date);
  const target = parseISODate(targetIso);

  let stepIndex = -1;

  if (rec.frequency === 'daily') {
    const diffDays = Math.round((target.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    if (diffDays >= 0) stepIndex = diffDays;
  } else if (rec.frequency === 'weekly' || rec.frequency === 'biweekly') {
    const allowedDays =
      rec.weekdays && rec.weekdays.length > 0 ? rec.weekdays : [start.getDay()];
    if (allowedDays.includes(target.getDay())) {
      const startMon = startOfWeek(start);
      const targetMon = startOfWeek(target);
      const weeksDiff = Math.round(
        (targetMon.getTime() - startMon.getTime()) / (1000 * 60 * 60 * 24 * 7)
      );
      if (weeksDiff >= 0) {
        if (rec.frequency === 'weekly') {
          stepIndex = weeksDiff;
        } else if (weeksDiff % 2 === 0) {
          stepIndex = weeksDiff / 2;
        }
      }
    }
  } else if (rec.frequency === 'monthly') {
    const monthsDiff =
      (target.getFullYear() - start.getFullYear()) * 12 + (target.getMonth() - start.getMonth());
    if (monthsDiff >= 0) {
      if (rec.monthlyMode === 'weekdayOfMonth') {
        if (target.getDay() === start.getDay()) {
          if (isLastWeekdayInMonth(start)) {
            if (isLastWeekdayInMonth(target)) stepIndex = monthsDiff;
          } else if (getWeekdayOrdinalInMonth(target) === getWeekdayOrdinalInMonth(start)) {
            stepIndex = monthsDiff;
          }
        }
      } else {
        const lastDayOfTargetMonth = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
        const expectedDay = Math.min(start.getDate(), lastDayOfTargetMonth);
        if (target.getDate() === expectedDay) stepIndex = monthsDiff;
      }
    }
  } else if (rec.frequency === 'yearly') {
    const yearsDiff = target.getFullYear() - start.getFullYear();
    if (yearsDiff >= 0 && target.getMonth() === start.getMonth()) {
      const lastDayOfTargetMonth = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
      const expectedDay = Math.min(start.getDate(), lastDayOfTargetMonth);
      if (target.getDate() === expectedDay) stepIndex = yearsDiff;
    }
  }

  if (stepIndex < 0) return false;
  if (rec.endType === 'count' && rec.count && stepIndex >= rec.count) {
    return false;
  }
  return true;
}

export function getOccurrencesForDate(bookings: Booking[], targetIso: string): BookingOccurrence[] {
  const result: BookingOccurrence[] = [];
  for (const b of bookings) {
    if (doesBookingOccurOnDate(b, targetIso)) {
      result.push({
        ...b,
        occurrenceDate: targetIso,
        isRecurringInstance: targetIso !== b.date,
      });
    }
  }
  return result.sort((a, b) => timeToMinutes(a.startTime) - timeToMinutes(b.startTime));
}

export function findBookingConflicts(
  bookings: Booking[],
  candidate: {
    id?: string;
    date: string;
    startTime: string;
    endTime: string;
    spaceIds: SpaceId[];
  }
): SpaceConflict[] {
  const conflicts: SpaceConflict[] = [];
  for (const b of bookings) {
    if (candidate.id && b.id === candidate.id) continue;
    if (!doesBookingOccurOnDate(b, candidate.date)) continue;
    if (!timesOverlap(candidate.startTime, candidate.endTime, b.startTime, b.endTime)) continue;
    for (const sp of candidate.spaceIds) {
      if (b.spaceIds.includes(sp)) {
        conflicts.push({ spaceId: sp, existingBooking: b });
      }
    }
  }
  return conflicts;
}

export function formatLongDate(iso: string, lang: Language): string {
  const d = parseISODate(iso);
  return new Intl.DateTimeFormat(LOCALE_MAP[lang], {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(d);
}

export function formatShortDay(date: Date, lang: Language): { weekday: string; dayNum: string; monthShort: string } {
  const locale = LOCALE_MAP[lang];
  return {
    weekday: new Intl.DateTimeFormat(locale, { weekday: 'short' }).format(date),
    dayNum: String(date.getDate()),
    monthShort: new Intl.DateTimeFormat(locale, { month: 'short' }).format(date),
  };
}

export function formatMonthYear(date: Date, lang: Language): string {
  return new Intl.DateTimeFormat(LOCALE_MAP[lang], {
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export function formatWeekdayHeaders(lang: Language): string[] {
  const monday = new Date(2024, 0, 1); // 2024-01-01 is a Monday
  return Array.from({ length: 7 }, (_, i) =>
    new Intl.DateTimeFormat(LOCALE_MAP[lang], { weekday: 'short' }).format(addDays(monday, i))
  );
}

export function getCurrentHHMM(): string {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
}
