import { Booking, GroupDef, SupabaseConfig } from '../types';

export const DEFAULT_SUPABASE_CONFIG: SupabaseConfig = {
  url: 'https://dxyyqmqytdularzhgjuy.supabase.co',
  anonKey: 'sb_publishable_xFp8eSiAK1T8iUIVS3UtwQ_nE2VtItq',
};

export interface RemoteState {
  groups: GroupDef[];
  bookings: Booking[];
  operatorPin?: string;
}

export async function fetchSupabaseState(config: SupabaseConfig): Promise<RemoteState | null> {
  const base = config.url.replace(/\/+$/, '');
  const res = await fetch(
    `${base}/rest/v1/oratorio_camerlata_state?id=eq.main&select=groups,bookings,operator_pin`,
    {
      headers: {
        apikey: config.anonKey,
        Authorization: `Bearer ${config.anonKey}`,
      },
    }
  );
  if (!res.ok) {
    throw new Error(`Supabase GET failed: ${res.status}`);
  }
  const rows = await res.json();
  if (!Array.isArray(rows) || rows.length === 0) {
    return null;
  }
  return {
    groups: Array.isArray(rows[0].groups) ? rows[0].groups : [],
    bookings: Array.isArray(rows[0].bookings) ? rows[0].bookings : [],
    operatorPin: rows[0].operator_pin || 'camerlata',
  };
}

export async function pushSupabaseState(
  config: SupabaseConfig,
  state: RemoteState
): Promise<void> {
  const base = config.url.replace(/\/+$/, '');
  const res = await fetch(`${base}/rest/v1/oratorio_camerlata_state?on_conflict=id`, {
    method: 'POST',
    headers: {
      apikey: config.anonKey,
      Authorization: `Bearer ${config.anonKey}`,
      'Content-Type': 'application/json',
      Prefer: 'resolution=merge-duplicates',
    },
    body: JSON.stringify({
      id: 'main',
      groups: state.groups,
      bookings: state.bookings,
      operator_pin: state.operatorPin || 'camerlata',
      updated_at: new Date().toISOString(),
    }),
  });
  if (!res.ok) {
    throw new Error(`Supabase POST failed: ${res.status}`);
  }
}
