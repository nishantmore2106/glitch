import React from 'react';
import { Search, ShoppingBag, ChevronDown } from 'lucide-react';
import { GlitchLogo } from './GlitchLogo';

interface TopNavProps {
  onSearchClick?: () => void;
  onBagClick?: () => void;
  onContactClick?: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  onSearchClick,
  onBagClick,
  onContactClick,
}) => {
  return (
    <div className="w-full h-full flex justify-between items-start pointer-events-none">
      
      {/* Left Area: Brand Capsule (Sits inside the 260x110 top-left cutout) */}
      <div className="w-[260px] h-full p-[var(--spacing-3)] pointer-events-auto">
        <div className="w-full h-full bg-black rounded-[var(--radius-pill)] flex items-center justify-center cursor-pointer transition-transform hover:scale-[1.02]">
          <GlitchLogo size="md" />
        </div>
      </div>

      {/* Spacer (The transparent area spanning the top) */}
      <div className="flex-1" />

      {/* Right Area: Icon Group & CTA (Sits inside the 420x110 top-right cutout) */}
      <div className="w-[420px] h-full p-[var(--spacing-3)] flex items-center justify-end gap-[var(--spacing-2)] pointer-events-auto">
        
        {/* Search Circle */}
        <button
          onClick={onSearchClick}
          aria-label="Search"
          className="w-14 h-14 rounded-[var(--radius-circle)] bg-black flex items-center justify-center text-white cursor-pointer transition-transform hover:scale-105 active:scale-95"
        >
          <Search className="w-4 h-4 stroke-[1.5]" />
        </button>

        {/* Shopping Bag Circle */}
        <button
          onClick={onBagClick}
          aria-label="Shopping Bag"
          className="w-14 h-14 rounded-[var(--radius-circle)] bg-black flex items-center justify-center text-white cursor-pointer relative transition-transform hover:scale-105 active:scale-95"
        >
          <ShoppingBag className="w-4 h-4 stroke-[1.5]" />
          <span className="absolute top-[18px] right-[18px] w-2 h-2 bg-white rounded-full" />
        </button>

        {/* Contact Pill */}
        <button
          onClick={onContactClick}
          className="h-14 pl-4 pr-6 rounded-[var(--radius-pill)] bg-black flex items-center gap-3 text-white font-space font-medium text-[length:var(--text-caption)] tracking-widest uppercase cursor-pointer transition-transform hover:scale-105 active:scale-95"
        >
          <div className="w-8 h-8 rounded-[var(--radius-circle)] bg-white flex items-center justify-center">
            <ChevronDown className="w-3 h-3 stroke-[2] text-black" />
          </div>
          <span>CONTACT</span>
        </button>

      </div>
    </div>
  );
};
