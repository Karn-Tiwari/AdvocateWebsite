import React from 'react';
import { FileText, Home, Landmark, Scale, Shield, Users } from 'lucide-react';
import { PracticeArea } from '../types/legal';

interface PracticeIconProps {
  name: PracticeArea['iconName'];
  className?: string;
}

export const PracticeIcon: React.FC<PracticeIconProps> = ({
  name,
  className = 'w-6 h-6 text-[#C6A04A]',
}) => {
  switch (name) {
    case 'shield':
      return <Shield className={className} />;
    case 'scale':
      return <Scale className={className} />;
    case 'home':
      return <Home className={className} />;
    case 'landmark':
      return <Landmark className={className} />;
    case 'users':
      return <Users className={className} />;
    case 'file':
    default:
      return <FileText className={className} />;
  }
};
