import { SpaceDef, SpaceId } from '../types';

export const SPACES: SpaceDef[] = [
  {
    id: 'sala-ingresso',
    capacity: '~25',
    accentColor: '#C85A32',
    softBg: '#FBECE6',
    iconName: 'door',
  },
  {
    id: 'salone-grande',
    capacity: '~120',
    accentColor: '#B86B23',
    softBg: '#FAF0E1',
    iconName: 'users',
  },
  {
    id: 'cucina',
    capacity: '~12',
    accentColor: '#A8443A',
    softBg: '#F9E6E4',
    iconName: 'utensils',
  },
  {
    id: 'aula-1',
    parentGroup: 'aula-studio',
    capacity: '~16',
    accentColor: '#4D7C5D',
    softBg: '#E8F2EB',
    iconName: 'book',
  },
  {
    id: 'aula-2',
    parentGroup: 'aula-studio',
    capacity: '~16',
    accentColor: '#3B6E6C',
    softBg: '#E4F0EF',
    iconName: 'book',
  },
  {
    id: 'aula-3',
    parentGroup: 'aula-studio',
    capacity: '~20',
    accentColor: '#5B6C8F',
    softBg: '#EAEFF6',
    iconName: 'book',
  },
  {
    id: 'campo-parcheggio',
    capacity: '~150+',
    accentColor: '#7A6838',
    softBg: '#F4F0E2',
    iconName: 'trees',
  },
];

export const AULA_STUDIO_IDS: SpaceId[] = ['aula-1', 'aula-2', 'aula-3'];

export function getSpaceById(id: SpaceId): SpaceDef {
  return SPACES.find((s) => s.id === id) ?? SPACES[0];
}
