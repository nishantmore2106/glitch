import React from 'react';
import { ArrowRight, Globe, Activity, Star } from 'lucide-react';

export const CommunitySection: React.FC = () => {
  // Custom geometric shapes for the editorial frames
  const leftClip = "polygon(0 0, 100% 0, 100% 75%, 75% 100%, 0 100%, 0 25%)";
  const centerClip = "polygon(15% 0, 85% 0, 100% 15%, 100% 100%, 0 100%, 0 15%)";
  const rightClip = "polygon(0 25%, 100% 0, 100% 100%, 25% 100%, 0 100%, 0 25%)";

  return (
    <section className="relative w-full min-h-screen z-10 pointer-events-none flex flex-col pt-[140px] pb-[100px] px-[var(--border-thick)]">
      
      {/* 
        TOP HEADER ROW 
      */}
      <div className="w-full flex flex-col md:flex-row items-start md:items-end justify-between px-[var(--spacing-5)] lg:px-[var(--spacing-7)] pointer-events-auto mb-[var(--spacing-7)] gap-8">
        
        {/* Left: Typography */}
        <div className="flex flex-col">
          <span className="font-space text-[10px] font-bold tracking-[0.2em] text-white/60 uppercase mb-[var(--spacing-3)] block">
            WORLD OF GLITCH
          </span>
          <h2 className="font-xsquare font-extrabold text-[48px] md:text-[64px] lg:text-[80px] leading-[1.0] tracking-superwide text-white uppercase break-words">
            THE<br />GLITCH<br />COLLECTIVE
          </h2>
        </div>

        {/* Center: Editorial Copy & CTA */}
        <div className="flex flex-col max-w-[280px]">
          <p className="font-space text-[12px] font-light leading-[1.8] text-white/80 tracking-wide mb-[var(--spacing-4)]">
            Athletes.<br />
            Creators.<br />
            Designers.<br />
            Built together through movement.
          </p>
          <button className="bg-white text-black rounded-[var(--radius-pill)] pl-[var(--spacing-4)] pr-[var(--spacing-2)] py-2 flex items-center gap-3 w-max font-space font-bold tracking-[0.1em] text-[10px] uppercase cursor-pointer hover:bg-neutral-200 active:scale-95 transition-all">
            MEET THE COMMUNITY
            <div className="bg-black rounded-full p-1.5 flex items-center justify-center">
              <ArrowRight className="w-3 h-3 text-white" strokeWidth={2.5} />
            </div>
          </button>
        </div>

        {/* Right: Micro Badge */}
        <div className="flex flex-col items-end text-right hidden lg:flex">
          <span className="font-xsquare text-[40px] text-white leading-none">120+</span>
          <span className="font-space text-[10px] font-medium tracking-[0.2em] text-white/50 uppercase mt-1">
            GLOBAL ATHLETES
          </span>
        </div>

      </div>

      {/* 
        EDITORIAL DISPLAY WINDOWS 
      */}
      <div className="w-full max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-4 lg:gap-8 px-[var(--spacing-4)] lg:px-[var(--spacing-7)] pointer-events-auto">
        
        {/* LEFT WINDOW - Male Athlete */}
        <div className="flex flex-col mt-0 md:mt-24">
          <div className="relative w-full aspect-[3/4] group">
            {/* Background Plate Layer */}
            <div 
              className="absolute inset-0 bg-[#151020] translate-x-2 translate-y-2 transition-transform group-hover:translate-x-3 group-hover:translate-y-3"
              style={{ clipPath: leftClip }}
            ></div>
            {/* Image Layer */}
            <div 
              className="absolute inset-0 bg-neutral-900 overflow-hidden"
              style={{ clipPath: leftClip }}
            >
              <img 
                src="/images/community-left.png" 
                alt="Urban Athlete" 
                className="w-full h-full object-cover object-center scale-[1.05] transition-transform duration-700 group-hover:scale-100"
              />
            </div>
          </div>
          {/* Bottom Info Strip */}
          <div className="flex items-start gap-4 mt-6">
            <Globe className="w-5 h-5 text-white/70 shrink-0 mt-0.5" strokeWidth={1.5} />
            <div className="flex flex-col">
              <span className="font-xsquare text-[14px] text-white tracking-widest uppercase mb-1">
                GLOBAL COMMUNITY
              </span>
              <span className="font-space text-[11px] font-light text-white/50 leading-relaxed max-w-[200px]">
                United through movement worldwide.
              </span>
            </div>
          </div>
        </div>

        {/* CENTER WINDOW - Female Standing (Hero) */}
        <div className="flex flex-col -mt-4 md:-mt-12 z-10">
          <div className="relative w-full aspect-[4/5] group">
            {/* Background Plate Layer */}
            <div 
              className="absolute inset-0 bg-[#151020] translate-x-3 translate-y-3 transition-transform group-hover:translate-x-4 group-hover:translate-y-4"
              style={{ clipPath: centerClip }}
            ></div>
            {/* Image Layer */}
            <div 
              className="absolute inset-0 bg-neutral-900 overflow-hidden shadow-2xl"
              style={{ clipPath: centerClip }}
            >
              <img 
                src="/images/community-center.png" 
                alt="Confident Female Athlete" 
                className="w-full h-full object-cover object-center scale-[1.05] transition-transform duration-700 group-hover:scale-100"
              />
            </div>
          </div>
          {/* Bottom Info Strip */}
          <div className="flex items-start gap-4 mt-6">
            <Star className="w-5 h-5 text-white/70 shrink-0 mt-0.5" strokeWidth={1.5} />
            <div className="flex flex-col">
              <span className="font-xsquare text-[14px] text-white tracking-widest uppercase mb-1">
                ATHLETE STORIES
              </span>
              <span className="font-space text-[11px] font-light text-white/50 leading-relaxed max-w-[200px]">
                Inspired by real people pushing boundaries.
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT WINDOW - Freestyle Dancer */}
        <div className="flex flex-col mt-0 md:mt-16">
          <div className="relative w-full aspect-[3/4] group">
            {/* Background Plate Layer */}
            <div 
              className="absolute inset-0 bg-[#151020] translate-x-2 translate-y-2 transition-transform group-hover:translate-x-3 group-hover:translate-y-3"
              style={{ clipPath: rightClip }}
            ></div>
            {/* Image Layer */}
            <div 
              className="absolute inset-0 bg-neutral-900 overflow-hidden"
              style={{ clipPath: rightClip }}
            >
              <img 
                src="/images/community-right.png" 
                alt="Freestyle Athlete" 
                className="w-full h-full object-cover object-center scale-[1.05] transition-transform duration-700 group-hover:scale-100"
              />
            </div>
          </div>
          {/* Bottom Info Strip */}
          <div className="flex items-start gap-4 mt-6">
            <Activity className="w-5 h-5 text-white/70 shrink-0 mt-0.5" strokeWidth={1.5} />
            <div className="flex flex-col">
              <span className="font-xsquare text-[14px] text-white tracking-widest uppercase mb-1">
                LIMITLESS EXPRESSION
              </span>
              <span className="font-space text-[11px] font-light text-white/50 leading-relaxed max-w-[200px]">
                Performance meets identity in every step.
              </span>
            </div>
          </div>
        </div>

      </div>

      {/* 
        BOTTOM SLIDER INDICATORS 
      */}
      <div className="w-full flex items-center justify-center gap-3 mt-16 pointer-events-auto">
        <div className="w-8 h-1 rounded-full bg-white transition-all"></div>
        <div className="w-3 h-1 rounded-full bg-white/20 hover:bg-white/50 transition-all cursor-pointer"></div>
        <div className="w-3 h-1 rounded-full bg-white/20 hover:bg-white/50 transition-all cursor-pointer"></div>
        <div className="w-3 h-1 rounded-full bg-white/20 hover:bg-white/50 transition-all cursor-pointer"></div>
      </div>

    </section>
  );
};
