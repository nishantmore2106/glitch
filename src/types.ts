export interface ProductCalloutData {
  id: string;
  name: string;
  price: string;
  // Position in percent relative to the hero viewport
  x: number; // percentage from left
  y: number; // percentage from top
  lineDirection: 'left' | 'right';
  lineWidth?: number; // length of horizontal line in px
}

export interface SideProductData {
  name: string;
  price: string;
  subtitle?: string;
  aspectRatio?: string;
  imageUrl?: string;
}

export interface BannerConfig {
  headlineLine1: string;
  headlineLine2: string;
  headlineLine3: string;
  brandName: string;
  ctaText: string;
  bgMode: 'black' | 'sample' | 'custom';
  customImageUrl?: string;
  showAnnotations: boolean;
  watermarkText: string;
  showWatermark: boolean;
}
