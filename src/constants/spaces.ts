import { SpaceDef, SpaceId } from '../types';

export const SPACES: SpaceDef[] = [
  {
    id: 'sala-ingresso',
    accentColor: '#C85A32',
    softBg: '#FBECE6',
    iconName: 'door',
  },
  {
    id: 'salone-grande',
    accentColor: '#B86B23',
    softBg: '#FAF0E1',
    iconName: 'users',
  },
  {
    id: 'cucina',
    accentColor: '#A8443A',
    softBg: '#F9E6E4',
    iconName: 'utensils',
  },
  {
    id: 'aula-studio',
    accentColor: '#4D7C5D',
    softBg: '#E8F2EB',
    iconName: 'book',
  },
  {
    id: 'campo-parcheggio',
    accentColor: '#7A6838',
    softBg: '#F4F0E2',
    iconName: 'trees',
  },
];

export function normalizeSpaceIds(rawIds: string[]): SpaceId[] {
  const validSet = new Set<SpaceId>(SPACES.map((s) => s.id));
  const mapped: SpaceId[] = [];
  for (const id of rawIds) {
    if (id === 'aula-1' || id === 'aula-2' || id === 'aula-3') {
      if (!mapped.includes('aula-studio')) mapped.push('aula-studio');
    } else if (validSet.has(id as SpaceId)) {
      if (!mapped.includes(id as SpaceId)) mapped.push(id as SpaceId);
    }
  }
  return mapped;
}

export function getSpaceById(id: SpaceId): SpaceDef {
  return SPACES.find((s) => s.id === id) ?? SPACES[0];
}
