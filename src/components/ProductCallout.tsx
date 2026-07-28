import React from 'react';
import { ProductCalloutData } from '../types';

interface ProductCalloutProps {
  callout: ProductCalloutData;
  onHover?: (callout: ProductCalloutData | null) => void;
}

export const ProductCallout: React.FC<ProductCalloutProps> = ({ callout, onHover }) => {
  const isRightOriented = callout.lineDirection === 'right';
  const lineWidth = callout.lineWidth || 110;

  return (
    <div
      className="absolute flex items-center z-20 group cursor-pointer transition-all duration-500"
      style={{
        left: `${callout.x}%`,
        top: `${callout.y}%`,
        transform: 'translate(-50%, -50%)',
      }}
      onMouseEnter={() => onHover?.(callout)}
      onMouseLeave={() => onHover?.(null)}
    >
      {isRightOriented ? (
        <div className="flex items-center gap-[var(--spacing-3)]">
          <div className="text-right flex flex-col opacity-80 group-hover:opacity-100 transition-opacity">
            <span className="font-space text-[length:var(--text-caption)] font-medium tracking-widest text-white uppercase whitespace-nowrap">
              {callout.name}
            </span>
            <span className="font-space text-[length:var(--text-caption)] font-light text-white tracking-widest mt-1">
              {callout.price}
            </span>
          </div>

          <div
            className="h-[1px] bg-white/40 group-hover:bg-white transition-all duration-500 relative"
            style={{ width: `${lineWidth}px` }}
          >
            <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-1.5 h-1.5 rounded-[var(--radius-circle)] bg-white group-hover:scale-[2] transition-transform duration-500" />
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-[var(--spacing-3)]">
          <div
            className="h-[1px] bg-white/40 group-hover:bg-white transition-all duration-500 relative"
            style={{ width: `${lineWidth}px` }}
          >
            <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-[var(--radius-circle)] bg-white group-hover:scale-[2] transition-transform duration-500" />
          </div>

          <div className="text-left flex flex-col opacity-80 group-hover:opacity-100 transition-opacity">
            <span className="font-space text-[length:var(--text-caption)] font-medium tracking-widest text-white uppercase whitespace-nowrap">
              {callout.name}
            </span>
            <span className="font-space text-[length:var(--text-caption)] font-light text-white tracking-widest mt-1">
              {callout.price}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
