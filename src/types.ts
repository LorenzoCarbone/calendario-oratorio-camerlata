export type Language = 'it' | 'en' | 'fr' | 'es' | 'fil' | 'si' | 'tr' | 'ar';

export type SpaceId =
  | 'sala-ingresso'
  | 'salone-grande'
  | 'cucina'
  | 'aula-studio'
  | 'campo-parcheggio';

export interface SpaceDef {
  id: SpaceId;
  accentColor: string;
  softBg: string;
  iconName: 'door' | 'users' | 'utensils' | 'book' | 'trees';
}

export interface GroupDef {
  id: string;
  name: string;
  color: string;
  category: string;
  defaultContact?: string;
}

export type RecurrenceFrequency = 'none' | 'daily' | 'weekly' | 'biweekly' | 'monthly' | 'yearly';
export type RecurrenceEndType = 'count' | 'until' | 'forever';
export type MonthlyRecurrenceMode = 'dayOfMonth' | 'weekdayOfMonth';

export interface RecurrenceRule {
  frequency: RecurrenceFrequency;
  endType: RecurrenceEndType;
  weekdays?: number[]; // 0 (Sun) .. 6 (Sat)
  monthlyMode?: MonthlyRecurrenceMode;
  count?: number;
  untilDate?: string; // YYYY-MM-DD
}

export interface Booking {
  id: string;
  date: string; // YYYY-MM-DD (start date)
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  spaceIds: SpaceId[];
  groupId: string;
  title: string;
  contactName?: string;
  contactPhone?: string;
  notes?: string;
  recurrence?: RecurrenceRule;
  createdBy?: string;
  createdAt: string;
}

export interface BookingOccurrence extends Booking {
  occurrenceDate: string;
  isRecurringInstance: boolean;
}

export type CalendarViewMode = 'day' | 'week' | 'month' | 'manage';

export interface SpaceConflict {
  spaceId: SpaceId;
  existingBooking: Booking;
}

export interface SupabaseConfig {
  url: string;
  anonKey: string;
}
