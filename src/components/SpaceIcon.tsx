import React from 'react';
import { BookOpen, DoorOpen, Trees, Users, Utensils } from 'lucide-react';
import { SpaceDef } from '../types';

interface SpaceIconProps {
  iconName: SpaceDef['iconName'];
  size?: number;
  color?: string;
}

export const SpaceIcon: React.FC<SpaceIconProps> = ({ iconName, size = 16, color }) => {
  switch (iconName) {
    case 'door':
      return <DoorOpen size={size} color={color} />;
    case 'users':
      return <Users size={size} color={color} />;
    case 'utensils':
      return <Utensils size={size} color={color} />;
    case 'book':
      return <BookOpen size={size} color={color} />;
    case 'trees':
      return <Trees size={size} color={color} />;
  }
};
