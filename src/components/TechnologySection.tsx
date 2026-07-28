import React from 'react';
import { 
  ArrowRight, 
  Layers, 
  Target, 
  Activity, 
  Grid, 
  Globe,
  ArrowUpFromLine,
  Maximize,
  Wind,
  ShieldCheck
} from 'lucide-react';

export const TechnologySection: React.FC = () => {
  return (
    <section className="relative w-full min-h-screen z-10 pointer-events-none flex flex-col items-center justify-center py-[2vh] px-[var(--border-thick)]">
      
      {/* 
        MAIN EDITORIAL WHITE PANEL 
      */}
      <div className="w-[98%] max-w-[1200px] bg-white rounded-[var(--radius-card-primary)] pointer-events-auto shadow-2xl flex flex-col p-[var(--spacing-3)] lg:p-[var(--spacing-4)]">
        
        {/* TOP ROW: Content & Cards */}
        <div className="flex flex-col lg:flex-row w-full gap-[var(--spacing-3)] mb-[var(--spacing-3)]">
          
          {/* LEFT COLUMN: Typography & CTA */}
          <div className="flex flex-col lg:w-5/12 justify-center pl-1">
            <span className="font-space text-[8px] font-bold tracking-[0.2em] text-black/60 uppercase mb-[var(--spacing-2)] block">
              BUILT DIFFERENT
            </span>
            <h2 className="font-xsquare font-extrabold text-[24px] lg:text-[32px] xl:text-[36px] leading-[1.05] tracking-superwide text-black uppercase break-words mb-[var(--spacing-3)]">
              ENGINEERED<br />TO ELEVATE<br />EVERY MOVE
            </h2>
            <p className="font-space text-[10px] font-medium leading-[1.5] text-black/80 tracking-wide max-w-[280px] mb-[var(--spacing-3)]">
              Precision in every thread.<br />
              Purpose in every detail.<br />
              Designed for those who don't follow,<br />
              but set the standard.
            </p>
            <button className="bg-black text-white rounded-[var(--radius-pill)] pl-[var(--spacing-3)] pr-1 py-1 flex items-center gap-2 w-max font-space font-bold tracking-[0.1em] text-[9px] uppercase cursor-pointer hover:bg-neutral-800 active:scale-95 transition-all mt-1">
              EXPLORE TECHNOLOGY 
              <div className="bg-white rounded-full p-1 flex items-center justify-center">
                <ArrowRight className="w-2.5 h-2.5 text-black" strokeWidth={2.5} />
              </div>
            </button>
          </div>

          {/* RIGHT COLUMN: Feature Cards */}
          <div className="flex flex-col lg:w-7/12 gap-[var(--spacing-2)] justify-center">
            
            {/* Top Row of Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--spacing-2)]">
              
              {/* Premium Materials Card */}
              <div className="bg-black rounded-[var(--radius-card-secondary)] p-[var(--spacing-3)] flex flex-col items-start text-white shadow-xl min-h-[90px]">
                <div className="flex items-center gap-2 mb-2">
                  <Layers className="w-4 h-4" strokeWidth={1.5} />
                  <h3 className="font-xsquare text-[12px] uppercase tracking-wide leading-tight">
                    PREMIUM<br/>MATERIALS
                  </h3>
                </div>
                <p className="font-space text-[9px] font-light text-white/70 leading-relaxed mt-auto">
                  Sourced for performance.<br/>Built to last.
                </p>
              </div>

              {/* Athlete Focused Card */}
              <div className="bg-white rounded-[var(--radius-card-secondary)] border border-black/10 p-[var(--spacing-3)] flex flex-col items-start text-black shadow-sm min-h-[90px]">
                <div className="flex items-center gap-2 mb-2">
                  <Target className="w-4 h-4" strokeWidth={1.5} />
                  <h3 className="font-xsquare text-[12px] uppercase tracking-wide leading-tight">
                    ATHLETE<br/>FOCUSED
                  </h3>
                </div>
                <p className="font-space text-[9px] font-medium text-black/60 leading-relaxed mt-auto">
                  Tested by athletes.<br/>Approved by performance.
                </p>
              </div>

            </div>

            {/* Bottom Row of Cards */}
            <div className="grid grid-cols-3 gap-[var(--spacing-2)]">
              
              {/* 98% Card */}
              <div className="bg-black rounded-[var(--radius-card-secondary)] p-[var(--spacing-3)] flex flex-col justify-between text-white shadow-xl aspect-square max-h-[120px]">
                <Activity className="w-4 h-4 mb-1 text-white/80" strokeWidth={1.5} />
                <div className="mt-auto">
                  <h3 className="font-xsquare text-[24px] md:text-[28px] uppercase tracking-wide leading-none mb-1">
                    98%
                  </h3>
                  <p className="font-space text-[8px] font-light text-white/70 leading-snug">
                    Performance<br/>Satisfaction
                  </p>
                </div>
              </div>

              {/* 50+ Card */}
              <div className="bg-white rounded-[var(--radius-card-secondary)] border border-black/10 p-[var(--spacing-3)] flex flex-col justify-between text-black shadow-sm aspect-square max-h-[120px]">
                <Grid className="w-4 h-4 mb-1 text-black/60" strokeWidth={1.5} />
                <div className="mt-auto">
                  <h3 className="font-xsquare text-[24px] md:text-[28px] uppercase tracking-wide leading-none mb-1">
                    50+
                  </h3>
                  <p className="font-space text-[8px] font-medium text-black/60 leading-snug">
                    High Performance<br/>Products
                  </p>
                </div>
              </div>

              {/* 25+ Card */}
              <div className="bg-black rounded-[var(--radius-card-secondary)] p-[var(--spacing-3)] flex flex-col justify-between text-white shadow-xl aspect-square max-h-[120px]">
                <Globe className="w-4 h-4 mb-1 text-white/80" strokeWidth={1.5} />
                <div className="mt-auto">
                  <h3 className="font-xsquare text-[24px] md:text-[28px] uppercase tracking-wide leading-none mb-1">
                    25+
                  </h3>
                  <p className="font-space text-[8px] font-light text-white/70 leading-snug">
                    Countries<br/>Worldwide
                  </p>
                </div>
              </div>

            </div>

          </div>

        </div>

        {/* BOTTOM ROW: Feature Strip */}
        <div className="flex flex-wrap md:flex-nowrap items-center justify-between border-t border-black/10 pt-[var(--spacing-3)] gap-2 px-1">
          
          <div className="flex items-center gap-2 flex-1 min-w-[45%] md:min-w-0">
            <ArrowUpFromLine className="w-4 h-4 text-black shrink-0" strokeWidth={1.5} />
            <div className="flex flex-col">
              <span className="font-space font-bold text-[7px] md:text-[8px] text-black tracking-widest uppercase leading-tight">
                MOISTURE WICKING
              </span>
              <span className="font-space font-medium text-[7px] md:text-[8px] text-black/60 mt-0.5 leading-tight">
                Stay dry. Every time.
              </span>
            </div>
          </div>

          <div className="hidden md:block w-px h-5 bg-black/10 mx-1"></div>

          <div className="flex items-center gap-2 flex-1 min-w-[45%] md:min-w-0">
            <Maximize className="w-4 h-4 text-black shrink-0" strokeWidth={1.5} />
            <div className="flex flex-col">
              <span className="font-space font-bold text-[7px] md:text-[8px] text-black tracking-widest uppercase leading-tight">
                4-WAY STRETCH
              </span>
              <span className="font-space font-medium text-[7px] md:text-[8px] text-black/60 mt-0.5 leading-tight">
                Move without limits.
              </span>
            </div>
          </div>

          <div className="hidden md:block w-px h-5 bg-black/10 mx-1"></div>

          <div className="flex items-center gap-2 flex-1 min-w-[45%] md:min-w-0">
            <Wind className="w-4 h-4 text-black shrink-0" strokeWidth={1.5} />
            <div className="flex flex-col">
              <span className="font-space font-bold text-[7px] md:text-[8px] text-black tracking-widest uppercase leading-tight">
                BREATHABLE FABRIC
              </span>
              <span className="font-space font-medium text-[7px] md:text-[8px] text-black/60 mt-0.5 leading-tight">
                Engineered for airflow.
              </span>
            </div>
          </div>

          <div className="hidden md:block w-px h-5 bg-black/10 mx-1"></div>

          <div className="flex items-center gap-2 flex-1 min-w-[45%] md:min-w-0">
            <ShieldCheck className="w-4 h-4 text-black shrink-0" strokeWidth={1.5} />
            <div className="flex flex-col">
              <span className="font-space font-bold text-[7px] md:text-[8px] text-black tracking-widest uppercase leading-tight">
                DURABLE & RELIABLE
              </span>
              <span className="font-space font-medium text-[7px] md:text-[8px] text-black/60 mt-0.5 leading-tight">
                Built for the long run.
              </span>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
};
