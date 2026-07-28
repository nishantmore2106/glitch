import React, { useState } from 'react';
import { TopNav } from './TopNav';
import { HeroHeadline } from './HeroHeadline';
import { ProductCallout } from './ProductCallout';
import { SideProductCard } from './SideProductCard';
import { ScrollAnimation } from './ScrollAnimation';
import { BannerConfig, ProductCalloutData } from '../types';

interface HeroBannerContainerProps {
  config: BannerConfig;
}

const DEFAULT_CALLOUTS: ProductCalloutData[] = [
  {
    id: 'callout-3',
    name: 'SHADOW CIRCUIT JACKET',
    price: '$450',
    x: 78,
    y: 65,
    lineDirection: 'left',
    lineWidth: 120,
  },
];

export const HeroBannerContainer: React.FC<HeroBannerContainerProps> = ({ config }) => {
  const [activeCallout, setActiveCallout] = useState<ProductCalloutData | null>(null);

  return (
    <>
      {/* 
        ========================================================================
        THE FIXED INDUSTRIAL SHELL
        These elements remain perfectly static on the screen across all sections.
        ========================================================================
      */}
      
      {/* 1. White Frame (Base Layer) */}
      <div className="fixed inset-0 bg-white rounded-[var(--radius-frame)] pointer-events-none z-0" />

      {/* 2. Black Content Area (Inset by Border Thickness) */}
      <div 
        className="fixed bg-black rounded-[calc(var(--radius-frame)-var(--border-thick))] overflow-hidden pointer-events-none z-0"
        style={{
          top: 'var(--border-thick)',
          left: 'var(--border-thick)',
          right: 'var(--border-thick)',
          bottom: 'var(--border-thick)',
        }}
      >
        <ScrollAnimation />
      </div>

      {/* 3. CNC Masking Shapes (Fixed cutouts layered ON TOP of the Black Area) */}
      
      {/* Top Left Cutout (Sits behind the Brand Capsule) */}
      <div 
        className="fixed bg-white rounded-br-[var(--radius-card-primary)] pointer-events-none z-20"
        style={{
          top: 'var(--border-thick)',
          left: 'var(--border-thick)',
          width: '260px',
          height: '110px'
        }}
      >
        <div className="absolute top-0 -right-[var(--radius-card-primary)] cnc-fillet-tl" />
        <div className="absolute -bottom-[var(--radius-card-primary)] left-0 cnc-fillet-tl" />
      </div>

      {/* Top Right Cutout (Sits behind the Navigation Icons) */}
      <div 
        className="fixed bg-white rounded-bl-[var(--radius-card-primary)] pointer-events-none z-20"
        style={{
          top: 'var(--border-thick)',
          right: 'var(--border-thick)',
          width: '420px',
          height: '110px'
        }}
      >
        <div className="absolute top-0 -left-[var(--radius-card-primary)] cnc-fillet-tr" />
        <div className="absolute -bottom-[var(--radius-card-primary)] right-0 cnc-fillet-tr" />
      </div>

      {/* Continuous Navigation Header spanning across the cutouts */}
      <div 
        className="fixed top-0 left-0 w-full h-[110px] pointer-events-auto z-30"
      >
         <TopNav />
      </div>

      {/* 
        ========================================================================
        SCROLLING HERO CONTENT
        This block exists in the normal document flow and scrolls up naturally.
        ========================================================================
      */}
      <section className="relative w-full h-screen z-10 pointer-events-none pt-[110px] pb-[var(--border-thick)] px-[var(--border-thick)]">
        
        {/* 12-Column Grid for Hero UI */}
        <div className="w-full h-full grid grid-cols-12 gap-[var(--spacing-3)] pointer-events-auto">
          
          {/* Left Zone: Typography (cols 1-5) */}
          <div className="col-span-5 flex flex-col justify-end pb-[var(--spacing-7)] pl-[var(--spacing-6)]">
            <HeroHeadline
              line1={config.headlineLine1}
              line2={config.headlineLine2}
              line3={config.headlineLine3}
            />
          </div>

          {/* Center/Right Zone: Hero Image Area & Annotations (cols 6-12) */}
          <div className="col-span-7 relative h-full">
            {config.showAnnotations && (
              <div className="absolute inset-0 pointer-events-none hidden sm:block z-10">
                {DEFAULT_CALLOUTS.map((callout) => (
                  <div key={callout.id} className="pointer-events-auto">
                    <ProductCallout callout={callout} onHover={setActiveCallout} />
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

        {/* Bottom Right Cutout (Houses the Hero Product Card) - Now scrolls with the section */}
        <div 
          className="absolute bg-white rounded-l-[var(--radius-card-primary)] pointer-events-auto z-20 p-[var(--spacing-3)]"
          style={{
            bottom: 'var(--border-thick)',
            right: 'var(--border-thick)',
          }}
        >
          <div className="absolute -top-[var(--radius-card-primary)] right-0 cnc-fillet-br" />
          <div className="absolute -bottom-[var(--radius-card-primary)] right-0 cnc-fillet-tr" />
          <SideProductCard />
        </div>

      </section>

    </>
  );
};
