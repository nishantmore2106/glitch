/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { HeroBannerContainer } from './components/HeroBannerContainer';
import { CollectionSection } from './components/CollectionSection';
import { ProductShowcaseSection } from './components/ProductShowcaseSection';
import { TechnologySection } from './components/TechnologySection';
import { CommunitySection } from './components/CommunitySection';
import { Footer } from './components/Footer';
import { BannerConfig } from './types';

const DEFAULT_CONFIG: BannerConfig = {
  headlineLine1: 'FUTURE',
  headlineLine2: 'FASHION,',
  headlineLine3: 'REDEFINED.',
  brandName: 'GLITCH',
  ctaText: 'SHOP NOW',
  bgMode: 'black',
  showAnnotations: true,
  watermarkText: 'GLITCH',
  showWatermark: true,
};

export default function App() {
  const [config] = useState<BannerConfig>(DEFAULT_CONFIG);

  return (
    <main className="h-[500vh] bg-black text-white font-space selection:bg-white selection:text-black relative w-full">
      {/* 
        The HeroBannerContainer now exports its fixed industrial shell
        and its normal scrolling content section.
      */}
      <HeroBannerContainer config={config} />
      
      {/* 
        The Collection Section is a normal DOM sibling that naturally follows.
      */}
      <CollectionSection />

      {/* 
        The Product Showcase Section (Third Section) 
      */}
      <ProductShowcaseSection />

      {/* 
        The Technology Panel (Fourth Section) 
      */}
      <TechnologySection />

      {/* 
        The Community Campaign (Fifth Section) 
      */}
      <CommunitySection />

      {/* 
        Site Footer
      */}
      <Footer />
    </main>
  );
}
