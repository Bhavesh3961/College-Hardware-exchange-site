import React from 'react';

interface RentHardwareLogoProps {
  className?: string;
  variant?: 'icon' | 'full' | 'shield';
  showText?: boolean;
}

export const RentHardwareLogo: React.FC<RentHardwareLogoProps> = ({
  className = 'w-full h-full object-contain',
  variant = 'icon',
  showText = false,
}) => {
  return (
    <div className={`flex items-center gap-2.5 ${showText ? 'w-auto' : ''}`}>
      <svg
        viewBox="0 0 100 100"
        className={className}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Rent Hardware Logo"
      >
        <defs>
          <linearGradient id="rhGradNavy" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0A1D37" />
            <stop offset="100%" stopColor="#1E293B" />
          </linearGradient>
          <linearGradient id="rhGradGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#C5A059" />
          </linearGradient>
          <linearGradient id="rhGradRed" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#EF4444" />
            <stop offset="100%" stopColor="#B22222" />
          </linearGradient>
          <linearGradient id="rhGradChip" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10B981" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
        </defs>

        {/* Outer squircle base */}
        <rect width="100" height="100" rx="24" fill="url(#rhGradNavy)" />
        <rect x="2" y="2" width="96" height="96" rx="22" stroke="url(#rhGradGold)" strokeWidth="2.5" strokeOpacity="0.7" />

        {/* Background circuit grid accents */}
        <path d="M20 50H28M72 50H80M50 20V28M50 72V80" stroke="#C5A059" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.4" />
        <path d="M28 35H35V28M65 28V35H72M72 65H65V72M35 72V65H28" stroke="#C5A059" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.35" />
        
        {/* Central Microchip Body */}
        <rect x="30" y="30" width="40" height="40" rx="10" fill="#0E2342" stroke="url(#rhGradGold)" strokeWidth="2.5" />

        {/* Microchip Pins Top & Bottom */}
        <rect x="37" y="24" width="4" height="6" rx="1" fill="#C5A059" />
        <rect x="48" y="24" width="4" height="6" rx="1" fill="#C5A059" />
        <rect x="59" y="24" width="4" height="6" rx="1" fill="#C5A059" />

        <rect x="37" y="70" width="4" height="6" rx="1" fill="#C5A059" />
        <rect x="48" y="70" width="4" height="6" rx="1" fill="#C5A059" />
        <rect x="59" y="70" width="4" height="6" rx="1" fill="#C5A059" />

        {/* Microchip Pins Left & Right */}
        <rect x="24" y="37" width="6" height="4" rx="1" fill="#C5A059" />
        <rect x="24" y="48" width="6" height="4" rx="1" fill="#C5A059" />
        <rect x="24" y="59" width="6" height="4" rx="1" fill="#C5A059" />

        <rect x="70" y="37" width="6" height="4" rx="1" fill="#C5A059" />
        <rect x="70" y="48" width="6" height="4" rx="1" fill="#C5A059" />
        <rect x="70" y="59" width="6" height="4" rx="1" fill="#C5A059" />

        {/* Circular Rental Exchange Loop Arrow in center */}
        <path
          d="M50 38C56.6274 38 62 43.3726 62 50C62 52.883 60.985 55.529 59.293 57.6"
          stroke="url(#rhGradGold)"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        {/* Top-Right Arrow Head */}
        <path d="M63 41L59 38L62 34" stroke="url(#rhGradGold)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

        <path
          d="M50 62C43.3726 62 38 56.6274 38 50C38 47.117 39.015 44.471 40.707 42.4"
          stroke="url(#rhGradRed)"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        {/* Bottom-Left Arrow Head */}
        <path d="M37 59L41 62L38 66" stroke="url(#rhGradRed)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

        {/* Center glowing core power node */}
        <circle cx="50" cy="50" r="4.5" fill="#10B981" />
        <circle cx="50" cy="50" r="2" fill="#FFFFFF" />
      </svg>

      {showText && (
        <div className="flex flex-col">
          <span className="font-headline font-extrabold text-base sm:text-lg text-[#0A1D37] tracking-tight leading-tight flex items-center gap-1">
            <span>Rent</span>
            <span className="text-[#B22222]">Hardware</span>
          </span>
          <span className="text-[10px] font-semibold text-[#75777e] tracking-wider uppercase">
            Peer-to-Peer Exchange
          </span>
        </div>
      )}
    </div>
  );
};
