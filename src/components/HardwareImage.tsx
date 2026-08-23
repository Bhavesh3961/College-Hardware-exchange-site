import React, { useState } from 'react';
import { Cpu, Radar, Zap, Activity, Layers, Wrench, ShieldCheck, Sparkles, Radio, Eye } from 'lucide-react';
import { HardwareCategory } from '../types';

interface HardwareImageProps {
  src?: string;
  alt: string;
  category?: HardwareCategory;
  className?: string;
  containerClassName?: string;
}

// Fallback high-res Unsplash tech hardware imagery if external URL fails
const CATEGORY_DEFAULT_IMAGES: Record<HardwareCategory, string> = {
  all: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80',
  microcontrollers: 'https://images.unsplash.com/photo-1553406830-ef2513450d76?w=800&auto=format&fit=crop&q=80',
  sensors: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&auto=format&fit=crop&q=80',
  actuators_motors: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?w=800&auto=format&fit=crop&q=80',
  lab_tools: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=800&auto=format&fit=crop&q=80',
  mechanical_fab: 'https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?w=800&auto=format&fit=crop&q=80',
};

export const HardwareImage: React.FC<HardwareImageProps> = ({
  src,
  alt,
  category = 'microcontrollers',
  className = 'w-full h-full object-cover',
  containerClassName = 'w-full h-full relative overflow-hidden bg-slate-900 flex items-center justify-center',
}) => {
  const [imgSrc, setImgSrc] = useState<string>(src || CATEGORY_DEFAULT_IMAGES[category]);
  const [triedFallback, setTriedFallback] = useState(false);
  const [isFailed, setIsFailed] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // If prop changes, update
  React.useEffect(() => {
    if (src) {
      setImgSrc(src);
      setTriedFallback(false);
      setIsFailed(false);
      setIsLoading(true);
    }
  }, [src]);

  const handleImageError = () => {
    if (!triedFallback) {
      setTriedFallback(true);
      setImgSrc(CATEGORY_DEFAULT_IMAGES[category] || CATEGORY_DEFAULT_IMAGES.microcontrollers);
      setIsLoading(true);
    } else {
      setIsFailed(true);
      setIsLoading(false);
    }
  };

  if (isFailed || !imgSrc) {
    // Elegant Vector Schematics Card with PCB aesthetics
    return (
      <div className={`${containerClassName} bg-gradient-to-br from-[#0A1D37] via-[#0f294d] to-[#0A1D37] p-5 text-white select-none relative`}>
        {/* Background circuit grid pattern */}
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#C5A059_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="absolute top-2 right-2 flex items-center gap-1 text-[9px] font-mono text-[#C5A059] px-2 py-0.5 rounded bg-black/40 border border-[#C5A059]/30">
          <span>HARDWARE</span>
        </div>

        <div className="relative z-10 flex flex-col items-center justify-center text-center max-w-[200px]">
          <div className="w-14 h-14 rounded-2xl bg-[#C5A059]/15 border border-[#C5A059]/40 backdrop-blur-md flex items-center justify-center text-[#C5A059] mb-2.5 shadow-lg">
            {category === 'microcontrollers' && <Cpu className="w-7 h-7" />}
            {category === 'sensors' && <Radar className="w-7 h-7" />}
            {category === 'actuators_motors' && <Zap className="w-7 h-7" />}
            {category === 'lab_tools' && <Activity className="w-7 h-7" />}
            {category === 'mechanical_fab' && <Layers className="w-7 h-7" />}
            {category === 'all' && <Cpu className="w-7 h-7" />}
          </div>

          <p className="text-xs font-bold text-white tracking-wide line-clamp-1 mb-0.5">{alt}</p>
          <div className="flex items-center gap-1 text-[10px] text-gray-300 font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="uppercase">{category.replace('_', ' ')}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={containerClassName}>
      {isLoading && (
        <div className="absolute inset-0 bg-[#0A1D37]/10 animate-pulse flex items-center justify-center">
          <Cpu className="w-6 h-6 text-[#C5A059] animate-spin" />
        </div>
      )}
      <img
        src={imgSrc}
        alt={alt}
        className={`${className} ${isLoading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300`}
        loading="lazy"
        referrerPolicy="no-referrer"
        onLoad={() => setIsLoading(false)}
        onError={handleImageError}
      />
    </div>
  );
};
