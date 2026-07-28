import React, { useState } from 'react';
import { Sliders, Eye, EyeOff, Image as ImageIcon, Sparkles, Code, Check, Upload, RefreshCw } from 'lucide-react';
import { BannerConfig } from '../types';

interface ToolbarProps {
  config: BannerConfig;
  onChangeConfig: (newConfig: BannerConfig) => void;
  onReset: () => void;
}

// Sample high-fashion cyberpunk model image for testing overlay alignment
const SAMPLE_FASHION_IMAGE =
  'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1200';

export const Toolbar: React.FC<ToolbarProps> = ({ config, onChangeConfig, onReset }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showCodeModal, setShowCodeModal] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCustomImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      onChangeConfig({
        ...config,
        bgMode: 'custom',
        customImageUrl: url,
      });
    }
  };

  const copyCSSCode = () => {
    const cssCode = `/* Pure CSS White Frame & Futuristic Hero Container */
.glitch-hero-frame {
  background-color: #000000;
  border: 20px solid #ffffff;
  border-radius: 40px;
  box-sizing: border-box;
  position: relative;
  overflow: hidden;
  min-height: 85vh;
  color: #ffffff;
}

/* Concave Corner Utility (Pure CSS box-shadow curve) */
.concave-corner-br {
  width: 24px;
  height: 24px;
  border-bottom-right-radius: 24px;
  box-shadow: 10px 10px 0 0 #ffffff;
}`;
    navigator.clipboard.writeText(cssCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      {/* Floating Control Toggle Button in bottom-center/left */}
      <div className="fixed bottom-4 right-4 z-50 flex items-center gap-2">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="bg-black border-2 border-white text-white px-4 py-2.5 rounded-full font-space text-xs font-semibold tracking-wider flex items-center gap-2 hover:bg-white hover:text-black transition-all cursor-pointer shadow-2xl active:scale-95"
        >
          <Sliders className="w-4 h-4" />
          <span>LAYOUT CONTROLS</span>
        </button>

        <button
          onClick={() => setShowCodeModal(true)}
          className="bg-black border-2 border-white text-white p-2.5 rounded-full hover:bg-white hover:text-black transition-all cursor-pointer shadow-2xl"
          title="View CSS Specs"
        >
          <Code className="w-4 h-4" />
        </button>
      </div>

      {/* Expanded Controls Drawer */}
      {isOpen && (
        <div className="fixed bottom-16 right-4 z-50 w-80 bg-black/95 border-2 border-white rounded-2xl p-5 text-white font-space text-xs shadow-2xl backdrop-blur-md animate-in fade-in slide-in-from-bottom-3 duration-200">
          <div className="flex items-center justify-between pb-3 border-b border-white/20 mb-4">
            <span className="font-orbitron text-xs font-bold tracking-widest uppercase">
              PREVIEW SETTINGS
            </span>
            <button
              onClick={onReset}
              className="text-[10px] text-white/60 hover:text-white flex items-center gap-1 uppercase tracking-wider"
            >
              <RefreshCw className="w-3 h-3" /> Reset
            </button>
          </div>

          {/* Background Mode Selector */}
          <div className="space-y-3 mb-4">
            <label className="text-[10px] font-semibold tracking-wider text-white/70 uppercase block">
              Background Mode
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => onChangeConfig({ ...config, bgMode: 'black' })}
                className={`py-2 px-3 rounded-lg border text-[11px] font-medium transition-all ${
                  config.bgMode === 'black'
                    ? 'bg-white text-black border-white'
                    : 'bg-black text-white/70 border-white/30 hover:border-white'
                }`}
              >
                Pure Black (#000)
              </button>
              <button
                onClick={() => onChangeConfig({ ...config, bgMode: 'sample' })}
                className={`py-2 px-3 rounded-lg border text-[11px] font-medium transition-all flex items-center justify-center gap-1.5 ${
                  config.bgMode === 'sample'
                    ? 'bg-white text-black border-white'
                    : 'bg-black text-white/70 border-white/30 hover:border-white'
                }`}
              >
                <ImageIcon className="w-3 h-3" />
                Test Model
              </button>
            </div>

            {/* Upload Custom Image */}
            <label className="flex items-center justify-center gap-2 w-full py-2 px-3 rounded-lg border border-dashed border-white/40 hover:border-white text-white/80 hover:text-white text-[11px] transition-all cursor-pointer">
              <Upload className="w-3.5 h-3.5" />
              <span>Upload Test Image</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleCustomImage}
                className="hidden"
              />
            </label>
          </div>

          {/* Annotation Toggle */}
          <div className="flex items-center justify-between py-2 border-t border-white/10">
            <span className="text-[11px] text-white/80">Product Annotations</span>
            <button
              onClick={() =>
                onChangeConfig({ ...config, showAnnotations: !config.showAnnotations })
              }
              className={`p-1.5 rounded-full border transition-all ${
                config.showAnnotations
                  ? 'bg-white text-black border-white'
                  : 'bg-black text-white/50 border-white/30'
              }`}
            >
              {config.showAnnotations ? (
                <Eye className="w-3.5 h-3.5" />
              ) : (
                <EyeOff className="w-3.5 h-3.5" />
              )}
            </button>
          </div>

          {/* Watermark Toggle */}
          <div className="flex items-center justify-between py-2 border-t border-white/10">
            <span className="text-[11px] text-white/80">Background GLITCH Watermark</span>
            <button
              onClick={() =>
                onChangeConfig({ ...config, showWatermark: !config.showWatermark })
              }
              className={`p-1.5 rounded-full border transition-all ${
                config.showWatermark
                  ? 'bg-white text-black border-white'
                  : 'bg-black text-white/50 border-white/30'
              }`}
            >
              {config.showWatermark ? (
                <Eye className="w-3.5 h-3.5" />
              ) : (
                <EyeOff className="w-3.5 h-3.5" />
              )}
            </button>
          </div>

          <div className="mt-4 pt-3 border-t border-white/20 text-[10px] text-white/50 text-center font-mono">
            CSS Frame: 20px Border • 40px Radius • Pure #000
          </div>
        </div>
      )}

      {/* Code / Specs Modal */}
      {showCodeModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-black border-2 border-white rounded-3xl p-6 max-w-lg w-full text-white font-space">
            <div className="flex items-center justify-between mb-4 border-b border-white/20 pb-3">
              <h3 className="font-orbitron text-sm font-bold tracking-widest uppercase">
                CSS FRAME ARCHITECTURE
              </h3>
              <button
                onClick={() => setShowCodeModal(false)}
                className="text-white/60 hover:text-white text-sm"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-white/80 mb-4 leading-relaxed">
              This banner utilizes pure HTML and CSS to create a 20px thick solid white border
              with a 40px outer radius and concave inward corner cradles.
            </p>

            <div className="bg-neutral-950 p-4 rounded-xl font-mono text-[11px] border border-white/20 text-neutral-300 overflow-x-auto mb-4">
              <pre>{`border: 20px solid #ffffff;
border-radius: 40px;
background-color: #000000;
/* Inverted Corner Cradles */
box-shadow: 10px 10px 0 0 #ffffff;`}</pre>
            </div>

            <button
              onClick={copyCSSCode}
              className="w-full py-3 rounded-full bg-white text-black font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 hover:bg-neutral-200 transition-all cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Code className="w-4 h-4" />}
              <span>{copied ? 'COPIED TO CLIPBOARD' : 'COPY CSS SPECS'}</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
};
