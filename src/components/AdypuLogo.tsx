import React, { useState } from 'react';
import adypuCrestImg from '../assets/adypu-crest.png';

interface AdypuLogoProps {
  className?: string;
  alt?: string;
  variant?: 'crest' | 'shield';
}

export const AdypuLogo: React.FC<AdypuLogoProps> = ({
  className = 'w-full h-full object-contain',
  alt = 'Ajeenkya DY Patil University Logo',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    // Beautiful, authentic University Vector Shield fallback
    return (
      <svg
        viewBox="0 0 100 100"
        className={className}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label={alt}
      >
        <rect width="100" height="100" rx="20" fill="#0A1D37" />
        {/* Shield Outline */}
        <path
          d="M50 14L24 24V48C24 64.5 35 79.5 50 86C65 79.5 76 64.5 76 48V24L50 14Z"
          fill="#0A1D37"
          stroke="#C5A059"
          strokeWidth="3"
        />
        {/* Inner Shield fill */}
        <path
          d="M50 18L28 27V48C28 62 37.5 75 50 81C62.5 75 72 62 72 48V27L50 18Z"
          fill="#1E293B"
        />
        {/* Crimson Ribbon Accent */}
        <path
          d="M50 20L30 28.5V47C30 52 32 57 35 62L50 78L65 62C68 57 70 52 70 47V28.5L50 20Z"
          fill="#B22222"
          opacity="0.85"
        />
        {/* Star */}
        <path
          d="M50 28L52.5 34.5H59.5L54 38.5L56 45L50 41L44 45L46 38.5L40.5 34.5H47.5L50 28Z"
          fill="#C5A059"
        />
        {/* ADYPU Text */}
        <text
          x="50"
          y="56"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontWeight="900"
          fontSize="11"
          letterSpacing="1"
        >
          ADYPU
        </text>
        {/* Pune Subtitle */}
        <text
          x="50"
          y="68"
          textAnchor="middle"
          fill="#C5A059"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontWeight="700"
          fontSize="7"
          letterSpacing="1.5"
        >
          PUNE
        </text>
      </svg>
    );
  }

  return (
    <img
      src={adypuCrestImg}
      alt={alt}
      className={className}
      onError={() => setHasError(true)}
      loading="eager"
      decoding="async"
    />
  );
};
