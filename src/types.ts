export type Language = 'it' | 'en' | 'fr';

export type SpaceId =
  | 'sala-ingresso'
  | 'salone-grande'
  | 'cucina'
  | 'aula-1'
  | 'aula-2'
  | 'aula-3'
  | 'campo-parcheggio';

export interface SpaceDef {
  id: SpaceId;
  parentGroup?: 'aula-studio';
  capacity?: string;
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

export type RecurrenceFrequency = 'none' | 'daily' | 'weekly' | 'monthly' | 'yearly';
export type RecurrenceEndType = 'count' | 'until' | 'forever';

export interface RecurrenceRule {
  frequency: RecurrenceFrequency;
  endType: RecurrenceEndType;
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
  createdAt: string;
}

export interface BookingOccurrence extends Booking {
  occurrenceDate: string; // YYYY-MM-DD for this specific instance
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
