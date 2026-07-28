import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SideProductData } from '../types';

interface SideProductCardProps {
  products?: SideProductData[];
  onSelectProduct?: (product: SideProductData) => void;
}

const DEFAULT_PRODUCTS: SideProductData[] = [
  {
    name: 'NEXUS CARGO',
    price: '$220',
    subtitle: 'Tactical Urban Pants',
    imageUrl: '/images/item-6.png'
  },
  {
    name: 'AERO SNEAKERS',
    price: '$340',
    subtitle: 'High-Traction Soles',
    imageUrl: '/images/shoes.png'
  },
  {
    name: 'OMNIXION PUFFER',
    price: '$540',
    subtitle: 'Cyberpunk Exo-Jacket',
    imageUrl: '/images/purple-jacket.png'
  }
];

export const SideProductCard: React.FC<SideProductCardProps> = ({
  products = DEFAULT_PRODUCTS,
  onSelectProduct,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentProduct = products[currentIndex] || products[0];

  const handlePrev = () => {
    const nextIdx = (currentIndex - 1 + products.length) % products.length;
    setCurrentIndex(nextIdx);
    onSelectProduct?.(products[nextIdx]);
  };

  const handleNext = () => {
    const nextIdx = (currentIndex + 1) % products.length;
    setCurrentIndex(nextIdx);
    onSelectProduct?.(products[nextIdx]);
  };

  return (
    <div 
      className="bg-black rounded-[var(--radius-card-secondary)] flex flex-col p-[var(--spacing-3)] relative overflow-hidden group pointer-events-auto"
      style={{
        width: 'clamp(320px, 22vw, 420px)',
        aspectRatio: '1.45 / 1'
      }}
    >
      {/* Top Controls: Circular Prev/Next Arrow Buttons */}
      <div className="absolute top-[var(--spacing-3)] right-[var(--spacing-3)] flex items-center gap-[var(--spacing-1)] z-10">
        <button
          onClick={handlePrev}
          aria-label="Previous Product"
          className="w-10 h-10 rounded-[var(--radius-circle)] bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-all cursor-pointer"
        >
          <ArrowLeft className="w-3 h-3 stroke-[1.5]" />
        </button>
        <button
          onClick={handleNext}
          aria-label="Next Product"
          className="w-10 h-10 rounded-[var(--radius-circle)] bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-all cursor-pointer"
        >
          <ArrowRight className="w-3 h-3 stroke-[1.5]" />
        </button>
      </div>

      <div className="flex-1 w-full flex items-end gap-[var(--spacing-3)] relative z-0">
        
        {/* Product Image Box */}
        <div className="w-[45%] h-full rounded-[var(--radius-card-small)] bg-neutral-900 border border-neutral-800 flex flex-col items-center justify-center relative overflow-hidden shrink-0">
          {currentProduct.imageUrl ? (
            <img 
              src={currentProduct.imageUrl} 
              alt={currentProduct.name} 
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
          ) : (
            <div className="w-8 h-8 rounded-[var(--radius-circle)] border border-neutral-700/60 flex items-center justify-center text-[10px] font-space text-neutral-500 uppercase z-10">
              IMG
            </div>
          )}
          <div className="absolute inset-0 bg-black/10 mix-blend-color-burn pointer-events-none" />
        </div>

        {/* Product Details Info */}
        <div className="flex flex-col justify-end pb-[var(--spacing-1)]">
          <span className="font-space font-medium text-[length:var(--text-caption)] tracking-widest text-white/80 uppercase block">
            {currentProduct.name}
          </span>
          <span className="font-space font-light text-[length:var(--text-subheading)] text-white mt-[var(--spacing-1)] block">
            {currentProduct.price}
          </span>
        </div>

      </div>
    </div>
  );
};
