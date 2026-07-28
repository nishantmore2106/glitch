import React, { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const PRODUCTS = [
  {
    id: 1,
    title: 'FLUFFY PURPLE JACKET',
    description: 'Engineered thermal insulation wrapped in a hyper-textured synthetic shell. Built for warmth.',
    image: '/images/purple-jacket.png',
  },
  {
    id: 2,
    title: 'NEON FLIGHT JACKET',
    description: 'Ultra-lightweight aerodynamic shell with luminescent threading. Designed for high-speed urban transit.',
    image: '/images/jacket-2.png',
  },
  {
    id: 3,
    title: 'AERO PLATFORM SNEAKERS',
    description: 'Engineered for zero gravity comfort. High-traction tactical soles combined with breathable mesh structure.',
    image: '/images/shoes.png',
  },
  {
    id: 4,
    title: 'VOID STOMPER BOOTS',
    description: 'All-terrain utility with ultra-dense polymer impact protection. Built to conquer the concrete jungle.',
    image: '/images/shoes-2.png',
  },
  {
    id: 5,
    title: 'KINETIC PERFORMANCE SHORTS',
    description: 'Engineered 4-way stretch fabric with moisture-wicking technology. Unrestricted motion for high-intensity output.',
    image: '/images/shorts.png',
  },
  {
    id: 6,
    title: 'NEXUS CARGO PANTS',
    description: 'Utilitarian design engineered for maximum mobility. Features reinforced knees and ample storage for essential gear.',
    image: '/images/item-6.png',
  }
];

export const ProductShowcaseSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === PRODUCTS.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? PRODUCTS.length - 1 : prev - 1));
  };

  return (
    <section className="relative w-full h-screen z-10 pointer-events-none flex items-center justify-center overflow-hidden">
      
      {/* Background Typography - BEST SELLER */}
      <div className="absolute inset-0 flex items-center justify-between px-[var(--spacing-6)] lg:px-[10%] pointer-events-none z-0">
        <h2 className="font-xsquare font-extrabold text-[40px] md:text-[60px] lg:text-[80px] leading-none tracking-superwide text-white/50 uppercase">
          BEST
        </h2>
        <h2 className="font-xsquare font-extrabold text-[40px] md:text-[60px] lg:text-[80px] leading-none tracking-superwide text-white/50 uppercase">
          SELLER
        </h2>
      </div>

      {/* Container for Circle and Navigation */}
      <div className="relative flex items-center justify-center gap-4 md:gap-12 pointer-events-auto">
        
        {/* Previous Button */}
        <button 
          onClick={handlePrev}
          className="bg-white/10 hover:bg-white text-white hover:text-black border border-white/20 rounded-full p-3 md:p-4 backdrop-blur-md transition-all active:scale-90 shadow-2xl z-20"
        >
          <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" strokeWidth={1.5} />
        </button>

        {/* Center Floating Solid White Circle */}
        <div className="relative w-[400px] h-[400px] md:w-[650px] md:h-[650px] rounded-full bg-white flex flex-col items-center justify-center z-10 shadow-2xl overflow-hidden">
          
          {/* Images (Crossfade Transition) */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {PRODUCTS.map((product, index) => (
              <img 
                key={product.id}
                src={product.image} 
                alt={product.title} 
                className={`absolute w-[70%] h-[70%] object-contain object-center translate-y-[-15%] transition-all duration-700 ease-in-out ${
                  index === currentIndex 
                    ? 'opacity-100 scale-100' 
                    : 'opacity-0 scale-95'
                }`}
              />
            ))}
          </div>

          {/* Product Details & CTA (Crossfade Transition) */}
          <div className="absolute bottom-[15%] flex flex-col items-center justify-center z-20 w-full px-8">
            <div className="bg-black border border-white/20 rounded-[var(--radius-card-secondary)] p-[var(--spacing-2)] flex flex-col items-center w-[260px] max-w-full shadow-2xl relative min-h-[140px]">
              
              {PRODUCTS.map((product, index) => (
                <div 
                  key={product.id}
                  className={`absolute inset-0 flex flex-col items-center p-[var(--spacing-2)] transition-all duration-700 ease-in-out ${
                    index === currentIndex 
                      ? 'opacity-100 translate-y-0 pointer-events-auto' 
                      : 'opacity-0 translate-y-4 pointer-events-none'
                  }`}
                >
                  <h3 className="font-xsquare text-[16px] text-white uppercase tracking-wider mb-1 text-center">
                    {product.title}
                  </h3>
                  <p className="font-space text-[10px] text-white/70 text-center leading-relaxed mb-3">
                    {product.description}
                  </p>
                  <div className="mt-auto w-full">
                    <button className="bg-white text-black rounded-[var(--radius-pill)] pl-[var(--spacing-3)] pr-[var(--spacing-2)] py-1.5 flex items-center justify-center gap-2 w-full font-space font-bold tracking-widest text-[10px] uppercase cursor-pointer hover:bg-neutral-200 active:scale-95 transition-all">
                      SHOP NOW <ArrowRight className="w-3 h-3" strokeWidth={2} />
                    </button>
                  </div>
                </div>
              ))}
              
            </div>
          </div>

        </div>

        {/* Next Button */}
        <button 
          onClick={handleNext}
          className="bg-white/10 hover:bg-white text-white hover:text-black border border-white/20 rounded-full p-3 md:p-4 backdrop-blur-md transition-all active:scale-90 shadow-2xl z-20"
        >
          <ChevronRight className="w-6 h-6 md:w-8 md:h-8" strokeWidth={1.5} />
        </button>

      </div>

    </section>
  );
};
