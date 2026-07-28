import React from 'react';
import { ArrowRight, Wind, Droplets, Activity, Layers, CloudRain, Maximize, Zap } from 'lucide-react';

export const FeaturesSection: React.FC = () => {
  return (
    <section className="relative w-full h-screen z-10 pointer-events-none flex flex-col justify-center py-[10vh]">
      
      {/* 
        THE EDITORIAL WHITE PANEL 
        Constructed with CSS geometry to wrap around the central background character.
      */}
      <div className="relative w-[92%] h-[88vh] mx-auto rounded-[var(--radius-frame)] overflow-hidden pointer-events-auto shadow-2xl">
        
        {/* Panel Geometry: Left, Top, Right (Leaves a transparent hole at bottom center) */}
        <div className="absolute top-0 left-0 w-[42%] h-full bg-white" />
        <div className="absolute top-0 right-0 w-[30%] h-full bg-white" />
        <div className="absolute top-0 left-[42%] right-[30%] h-[35%] bg-white" />
        
        {/* Inner CNC Fillets to perfectly round the cutout corners */}
        <div className="absolute top-[35%] left-[42%] cnc-fillet-tl" />
        <div className="absolute top-[35%] right-[30%] cnc-fillet-tr" />

        {/* 
          CONTENT LAYER 
          Positioned strictly inside the white panels.
        */}
        <div className="absolute inset-0 pointer-events-none">
          
          {/* UPPER LEFT: Typography & CTA */}
          <div className="absolute top-[12%] left-[8%] w-[28%] flex flex-col pointer-events-auto">
            <span className="font-space text-[length:var(--text-caption)] font-bold tracking-[0.2em] text-black/60 uppercase mb-[var(--spacing-3)] block">
              NEXT GENERATION SPORTSWEAR
            </span>
            <h2 className="font-xsquare font-extrabold text-[length:var(--text-display-xl)] leading-[0.95] tracking-superwide text-black uppercase break-words">
              CRAFTED<br />FOR<br />MOVEMENT
            </h2>
            <p className="font-space text-[length:var(--text-body)] font-medium leading-[1.8] mt-[var(--spacing-4)] text-black/80 tracking-wide">
              Every stitch.<br />
              Every fabric.<br />
              Every detail engineered for athletes who demand performance without compromise.
            </p>
          </div>

          {/* LOWER LEFT: CTA */}
          <div className="absolute bottom-[20%] left-[8%] pointer-events-auto">
            <button className="bg-black text-white rounded-[var(--radius-pill)] pl-[var(--spacing-5)] pr-[var(--spacing-4)] py-[var(--spacing-3)] flex items-center gap-3 w-max font-space font-bold tracking-[0.15em] text-[length:var(--text-caption)] cursor-pointer hover:bg-neutral-800 active:scale-95 transition-all shadow-xl">
              DISCOVER COLLECTION <ArrowRight className="w-5 h-5" strokeWidth={2} />
            </button>
          </div>

          {/* BOTTOM LEFT: Feature Strip */}
          <div className="absolute bottom-[6%] left-[8%] right-[30%] flex justify-start gap-12 pointer-events-auto border-t border-black/10 pt-[var(--spacing-4)]">
            <div className="flex items-center gap-3">
              <Wind className="w-4 h-4 text-black" strokeWidth={2} />
              <span className="font-space text-[10px] text-black tracking-[0.2em] uppercase font-bold">
                Breathable
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Droplets className="w-4 h-4 text-black" strokeWidth={2} />
              <span className="font-space text-[10px] text-black tracking-[0.2em] uppercase font-bold">
                Water Resistant
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Activity className="w-4 h-4 text-black" strokeWidth={2} />
              <span className="font-space text-[10px] text-black tracking-[0.2em] uppercase font-bold">
                4-Way Stretch
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Layers className="w-4 h-4 text-black" strokeWidth={2} />
              <span className="font-space text-[10px] text-black tracking-[0.2em] uppercase font-bold">
                Premium Fabric
              </span>
            </div>
          </div>

          {/* UPPER RIGHT: Stacked Statistic Cards */}
          <div className="absolute top-[12%] right-[8%] flex gap-[var(--spacing-3)] pointer-events-auto">
            
            <div className="w-[180px] bg-black rounded-[var(--radius-card-secondary)] p-[var(--spacing-4)] flex flex-col shadow-2xl">
              <span className="font-xsquare text-[48px] leading-none text-white mb-2">98%</span>
              <p className="font-space text-[length:var(--text-caption)] font-medium text-white/70 leading-relaxed">
                Athlete-tested comfort rating.
              </p>
            </div>

            <div className="w-[160px] bg-white rounded-[var(--radius-card-secondary)] border-2 border-black p-[var(--spacing-4)] flex flex-col shadow-xl">
              <h3 className="font-xsquare text-[length:var(--text-subheading)] text-black uppercase tracking-wider mb-2 leading-tight">
                ADVANCED<br/>FABRIC
              </h3>
              <p className="font-space text-[10px] font-medium text-black/70 leading-relaxed">
                Ultra-light engineered textiles.
              </p>
            </div>

          </div>

          {/* MIDDLE RIGHT: Large Feature Card */}
          <div className="absolute top-[45%] right-[8%] w-[360px] bg-black rounded-[var(--radius-card-secondary)] p-[var(--spacing-4)] flex flex-col shadow-2xl pointer-events-auto transform -translate-y-1/2">
            <div className="flex justify-between items-start mb-[var(--spacing-3)]">
              <h3 className="font-xsquare text-[24px] text-white uppercase tracking-wide">
                4-WAY STRETCH
              </h3>
              <Maximize className="w-6 h-6 text-white" strokeWidth={1.5} />
            </div>
            <p className="font-space text-[length:var(--text-body)] font-medium text-white/70 leading-relaxed max-w-[80%]">
              Maximum flexibility during movement. Engineered to follow your body's natural motion geometry.
            </p>
          </div>

          {/* BOTTOM RIGHT: Feature Card */}
          <div className="absolute bottom-[18%] right-[8%] w-[280px] bg-black rounded-[var(--radius-card-secondary)] p-[var(--spacing-4)] flex flex-col shadow-2xl pointer-events-auto">
            <div className="flex items-center gap-3 mb-[var(--spacing-3)]">
              <CloudRain className="w-6 h-6 text-white" strokeWidth={1.5} />
              <h3 className="font-xsquare text-[16px] text-white uppercase tracking-widest mt-1">
                WEATHER PROTECTION
              </h3>
            </div>
            <p className="font-space text-[length:var(--text-caption)] font-medium text-white/70 leading-relaxed">
              Built for changing conditions. Uncompromising protection from wind and rain.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};
