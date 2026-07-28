import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const CATEGORY_IMAGES: Record<string, string> = {
  'JACKETS': '/images/purple-jacket.png',
  'SHORTS': '/images/shorts.png',
  'SHOES': '/images/shoes.png',
  'SPORTSWEAR': '/images/item-6.png',
};

export const CollectionSection: React.FC = () => {
  return (
    <section className="relative w-full min-h-screen z-10 pointer-events-none flex flex-col pt-[110px] pb-[var(--border-thick)] px-[var(--border-thick)]">

      {/* 12-Column Grid matching the Hero Layout */}
      <div className="w-full flex-1 grid grid-cols-12 gap-[var(--spacing-3)] pointer-events-auto">

        {/* Left Editorial Area (Cols 1-4) */}
        <div className="col-span-6 flex flex-col justify-center pl-[var(--spacing-6)]">
          <h2 className="font-xsquare font-extrabold text-[42px] lg:text-[60px] leading-[1.1] tracking-superwide text-white uppercase break-words">
            OUR<br />COLLECTION
          </h2>
          <p className="font-space text-[length:var(--text-body)] font-light leading-relaxed max-w-[340px] mt-[var(--spacing-4)] text-white/90 tracking-wide">
            Engineered for performance. Designed for the future. Built to stand out in every environment.
          </p>
          <button className="mt-[var(--spacing-5)] bg-white text-black rounded-[var(--radius-pill)] px-[var(--spacing-5)] py-[var(--spacing-2)] w-max font-space font-bold tracking-[0.1em] text-[length:var(--text-caption)] cursor-pointer hover:bg-neutral-200 active:scale-95 transition-all">
            SHOP ALL
          </button>
        </div>

        {/* Center Background Region (Cols 5-12) - Reserved for scroll animation visibility */}
        <div className="col-span-8 relative"></div>

      </div>

      {/* Bottom Category Cards Row */}
      <div className="w-full grid grid-cols-4 gap-[var(--spacing-3)] mt-[var(--spacing-5)] pointer-events-auto px-[var(--spacing-3)] pb-[var(--spacing-3)]">
        {['JACKETS', 'SHORTS', 'SHOES', 'SPORTSWEAR'].map((category) => (
          <div
            key={category}
            className="group bg-black rounded-[var(--radius-card-primary)] border-[var(--border-thick)] border-white aspect-[2/1] p-[var(--spacing-3)] flex flex-col justify-between cursor-pointer overflow-hidden relative"
          >
            {/* Top Bar: Title & Arrow */}
            <div className="flex justify-between items-start w-full relative z-10">
              <h3 className="font-xsquare text-[length:var(--text-subheading)] text-white uppercase tracking-wider">
                {category}
              </h3>
              <ArrowUpRight className="w-5 h-5 text-white opacity-50 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" strokeWidth={1.5} />
            </div>

            {/* Background Image */}
            <div className="absolute inset-0 w-full h-full z-0 transition-opacity duration-500">
              <img 
                src={CATEGORY_IMAGES[category]} 
                alt={category} 
                className="w-full h-full object-cover object-center opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
              />
            </div>
          </div>
        ))}
      </div>

    </section>
  );
};
