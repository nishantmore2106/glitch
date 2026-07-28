import React from 'react';

interface GlitchLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const GlitchLogo: React.FC<GlitchLogoProps> = ({ className = '', size = 'md' }) => {
  // Dimension adjustments based on size
  const heightMap = {
    sm: 'h-3',
    md: 'h-3.5',
    lg: 'h-5',
  };

  return (
    <div className={`inline-flex items-center select-none ${className}`}>
      {/* Precision SVG Vector of GLITCH matching the segmented techno-font reference */}
      <svg
        viewBox="0 0 170 26"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${heightMap[size]} w-auto text-white fill-current stroke-none`}
        aria-label="GLITCH"
      >
        {/* Letter G */}
        <path d="M 2 2 H 22 C 24 2 26 4 26 6 V 8 H 20 V 6 H 6 V 20 H 20 V 15 H 14 V 10 H 26 V 20 C 26 23 23 26 20 26 H 2 Z" />

        {/* Letter L */}
        <path d="M 32 2 H 38 V 20 H 54 V 26 H 32 Z" />

        {/* Letter I */}
        <path d="M 60 2 H 72 V 6 H 69 V 20 H 72 V 26 H 60 V 20 H 63 V 6 H 60 Z" />

        {/* Letter T */}
        <path d="M 78 2 H 104 V 8 H 94 V 26 H 88 V 8 H 78 Z" />

        {/* Letter C */}
        <path d="M 110 2 H 132 C 134 2 136 4 136 6 V 8 H 128 V 6 H 116 V 20 H 128 V 18 H 136 V 20 C 136 23 133 26 130 26 H 110 Z" />

        {/* Letter H */}
        <path d="M 142 2 H 148 V 10 H 160 V 2 H 166 V 26 H 160 V 16 H 148 V 26 H 142 Z" />
      </svg>
    </div>
  );
};
