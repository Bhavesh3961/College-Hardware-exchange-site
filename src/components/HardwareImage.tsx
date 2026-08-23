import React, { useState } from 'react';
import { Cpu, Radar, Zap, Activity, Layers, ShieldCheck } from 'lucide-react';
import { HardwareCategory } from '../types';

interface HardwareImageProps {
  src?: string;
  alt: string;
  category?: HardwareCategory;
  className?: string;
  containerClassName?: string;
}

const CATEGORY_FALLBACK_ICONS: Record<HardwareCategory, React.ComponentType<{ className?: string }>> = {
  all: Cpu,
  microcontrollers: Cpu,
  sensors: Radar,
  actuators_motors: Zap,
  lab_tools: Activity,
  mechanical_fab: Layers,
};

const CATEGORY_GRADIENTS: Record<HardwareCategory, string> = {
  all: 'from-[#0A1D37] to-[#1E3A8A]',
  microcontrollers: 'from-[#0A1D37] to-[#1E293B]',
  sensors: 'from-[#064E3B] to-[#0A1D37]',
  actuators_motors: 'from-[#7C2D12] to-[#0A1D37]',
  lab_tools: 'from-[#1E1B4B] to-[#0A1D37]',
  mechanical_fab: 'from-[#312E81] to-[#1E293B]',
};

export const HardwareImage: React.FC<HardwareImageProps> = ({
  src,
  alt,
  category = 'microcontrollers',
  className = 'w-full h-full object-cover',
  containerClassName = 'w-full h-full relative overflow-hidden bg-gray-100 flex items-center justify-center',
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const IconComponent = CATEGORY_FALLBACK_ICONS[category] || Cpu;
  const gradient = CATEGORY_GRADIENTS[category] || 'from-[#0A1D37] to-[#1E293B]';

  if (!src || hasError) {
    return (
      <div className={`${containerClassName} bg-gradient-to-br ${gradient} p-4 text-white select-none`}>
        <div className="flex flex-col items-center justify-center text-center">
          <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center text-[#C5A059] border border-white/20 mb-2 shadow-inner">
            <IconComponent className="w-6 h-6" />
          </div>
          <p className="text-xs font-bold text-white/90 line-clamp-1 max-w-[180px]">{alt}</p>
          <span className="text-[10px] text-white/60 font-mono mt-0.5 uppercase tracking-wider">
            ADYPU Verified Gear
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={containerClassName}>
      {isLoading && (
        <div className="absolute inset-0 bg-gray-100 animate-pulse flex items-center justify-center">
          <IconComponent className="w-6 h-6 text-gray-300 animate-bounce" />
        </div>
      )}
      <img
        src={src}
        alt={alt}
        className={`${className} ${isLoading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300`}
        referrerPolicy="no-referrer"
        crossOrigin="anonymous"
        loading="lazy"
        onLoad={() => setIsLoading(false)}
        onError={() => {
          setIsLoading(false);
          setHasError(true);
        }}
      />
    </div>
  );
};
