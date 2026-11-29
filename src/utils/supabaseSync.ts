import { Booking, GroupDef, SupabaseConfig } from '../types';

export const SUPABASE_SQL_SETUP = `-- Esegui questo script nell'SQL Editor del tuo progetto Supabase condiviso
-- La tabella ha il prefisso "oratorio_camerlata_" per non interferire con le altre tue app
create table if not exists oratorio_camerlata_state (
  id text primary key,
  groups jsonb not null default '[]'::jsonb,
  bookings jsonb not null default '[]'::jsonb,
  operator_pin text not null default 'camerlata',
  updated_at timestamptz not null default now()
);

alter table oratorio_camerlata_state enable row level security;

create policy "Lettura e scrittura oratorio_camerlata"
  on oratorio_camerlata_state
  for all
  using (true)
  with check (true);
`;

export interface RemoteState {
  groups: GroupDef[];
  bookings: Booking[];
  operatorPin?: string;
}

export async function fetchSupabaseState(config: SupabaseConfig): Promise<RemoteState | null> {
  const base = config.url.replace(/\/+$/, '');
  const res = await fetch(`${base}/rest/v1/oratorio_camerlata_state?id=eq.main&select=groups,bookings,operator_pin`, {
    headers: {
      apikey: config.anonKey,
      Authorization: `Bearer ${config.anonKey}`,
    },
  });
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
