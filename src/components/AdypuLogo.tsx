import React from 'react';
import { RentHardwareLogo } from './RentHardwareLogo';

interface AdypuLogoProps {
  className?: string;
  alt?: string;
  variant?: 'crest' | 'shield';
}

export const AdypuLogo: React.FC<AdypuLogoProps> = ({
  className = 'w-full h-full object-contain',
}) => {
  return <RentHardwareLogo className={className} />;
};
