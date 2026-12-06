import { Booking, GroupDef, SupabaseConfig } from '../types';
import { normalizeSpaceIds } from '../constants/spaces';
import { createSeedBookings, DEFAULT_GROUPS } from '../data/seedData';
import { DEFAULT_SUPABASE_CONFIG, fetchSupabaseState, pushSupabaseState } from './supabaseSync';

const STORAGE_KEY = 'oratorio_camerlata_data_v1';
const SUPABASE_CFG_KEY = 'oratorio_camerlata_supabase_v1';
const OPERATOR_PIN_KEY = 'oratorio_camerlata_pin_v1';
const OPERATOR_NAME_KEY = 'oratorio_camerlata_operator_name_v1';

export function getStoredOperatorName(): string {
  try {
    return localStorage.getItem(OPERATOR_NAME_KEY) || '';
  } catch {
    return '';
  }
}

export function setStoredOperatorName(name: string): void {
  try {
    localStorage.setItem(OPERATOR_NAME_KEY, name);
  } catch {
    // ignore
  }
}

function migrateBookings(bookings: Booking[]): Booking[] {
  return bookings.map((b) => ({
    ...b,
    spaceIds: normalizeSpaceIds(b.spaceIds as unknown as string[]),
  }));
}

export interface AppDataPayload {
  groups: GroupDef[];
  bookings: Booking[];
  operatorPin?: string;
}

export function getStoredSupabaseConfig(): SupabaseConfig | null {
  try {
    const raw = localStorage.getItem(SUPABASE_CFG_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed?.url && parsed?.anonKey) return parsed;
    }
  } catch {
    // ignore
  }
  return DEFAULT_SUPABASE_CONFIG;
}

export function setStoredSupabaseConfig(config: SupabaseConfig | null): void {
  try {
    if (!config) {
      localStorage.removeItem(SUPABASE_CFG_KEY);
    } else {
      localStorage.setItem(SUPABASE_CFG_KEY, JSON.stringify(config));
    }
  } catch {
    // ignore
  }
}

export function getStoredOperatorPin(): string {
  try {
    return localStorage.getItem(OPERATOR_PIN_KEY) || 'camerlata';
  } catch {
    return 'camerlata';
  }
}

export function setStoredOperatorPin(pin: string): void {
  try {
    localStorage.setItem(OPERATOR_PIN_KEY, pin);
  } catch {
    // ignore
  }
}

export async function loadAppData(): Promise<AppDataPayload> {
  const sbConfig = getStoredSupabaseConfig();
  if (sbConfig) {
    try {
      const remote = await fetchSupabaseState(sbConfig);
      if (remote) {
        const migrated = { ...remote, bookings: migrateBookings(remote.bookings) };
        saveToLocalStorage(migrated);
        if (migrated.operatorPin) setStoredOperatorPin(migrated.operatorPin);
        return migrated;
      }
      // Initialize remote if empty
      const local = readFromLocalStorage() ?? {
        groups: DEFAULT_GROUPS,
        bookings: createSeedBookings(),
        operatorPin: getStoredOperatorPin(),
      };
      await pushSupabaseState(sbConfig, local);
      return local;
    } catch {
      // Fall through to local/API if Supabase is unreachable
    }
  }

  const isFileProtocol = typeof window !== 'undefined' && window.location.protocol === 'file:';

  if (!isFileProtocol) {
    try {
      const res = await fetch('/api/data');
      if (res.ok) {
        const json = await res.json();
        if (json && json.initialized && Array.isArray(json.bookings) && Array.isArray(json.groups)) {
          saveToLocalStorage({ groups: json.groups, bookings: json.bookings });
          return { groups: json.groups, bookings: json.bookings, operatorPin: getStoredOperatorPin() };
        }
        const local = readFromLocalStorage();
        const initial = local ?? { groups: DEFAULT_GROUPS, bookings: createSeedBookings() };
        await saveAppData(initial);
        return { ...initial, operatorPin: getStoredOperatorPin() };
      }
    } catch {
      // Fallback to localStorage
    }
  }

  const local = readFromLocalStorage();
  if (local) return { ...local, bookings: migrateBookings(local.bookings), operatorPin: getStoredOperatorPin() };

  const seeded = { groups: DEFAULT_GROUPS, bookings: createSeedBookings() };
  saveToLocalStorage(seeded);
  return { ...seeded, operatorPin: getStoredOperatorPin() };
}

export async function saveAppData(payload: AppDataPayload): Promise<void> {
  saveToLocalStorage(payload);
  if (payload.operatorPin) {
    setStoredOperatorPin(payload.operatorPin);
  }

  const sbConfig = getStoredSupabaseConfig();
  if (sbConfig) {
    try {
      await pushSupabaseState(sbConfig, {
        groups: payload.groups,
        bookings: payload.bookings,
        operatorPin: payload.operatorPin || getStoredOperatorPin(),
      });
    } catch {
      // ignore network errors
    }
  }

  if (typeof window !== 'undefined' && window.location.protocol === 'file:') {
    return;
  }

  try {
    await fetch('/api/data', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch {
    // Offline / static mode
  }
}

function readFromLocalStorage(): AppDataPayload | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed.groups) && Array.isArray(parsed.bookings)) {
      return { groups: parsed.groups, bookings: parsed.bookings };
    }
    return null;
  } catch {
    return null;
  }
}

function saveToLocalStorage(payload: AppDataPayload): void {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ groups: payload.groups, bookings: payload.bookings })
    );
  } catch {
    // Ignore quota errors
  }
}
