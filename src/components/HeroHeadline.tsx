import React from 'react';

interface HeroHeadlineProps {
  line1?: string;
  line2?: string;
  line3?: string;
}

export const HeroHeadline: React.FC<HeroHeadlineProps> = ({
  line1 = 'FUTURE',
  line2 = 'FASHION,',
  line3 = 'REDEFINED.',
}) => {
  return (
    <div className="flex flex-col select-none z-10">
      <h1 className="font-xsquare font-extrabold text-[64px] lg:text-[80px] 2xl:text-[110px] leading-[1.05] tracking-superwide text-left uppercase text-white">
        <span className="block">{line1}</span>
        <span className="block">{line2}</span>
        <span className="block">{line3}</span>
      </h1>
    </div>
  );
};
