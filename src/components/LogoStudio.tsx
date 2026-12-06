import React, { useState } from 'react';
import { LogoDirection } from '@/lib/brand-engine';
import { Download, Copy, Check, Sparkles, Moon, Sun, Layers } from 'lucide-react';

interface LogoStudioProps {
  logos: LogoDirection[];
  brandName: string;
  primaryColor: string;
  inkColor: string;
  canvasColor: string;
  onReroll?: () => void;
}

export const LogoStudio: React.FC<LogoStudioProps> = ({
  logos,
  brandName,
  primaryColor,
  inkColor,
  canvasColor,
  onReroll,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'canvas' | 'dark' | 'light'>('canvas');
  const [activeTab, setActiveTab] = useState<string>('all');

  const handleCopySvg = (logo: LogoDirection) => {
    navigator.clipboard.writeText(logo.svgMarkup);
    setCopiedId(logo.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDownloadSvg = (logo: LogoDirection) => {
    const blob = new Blob([logo.svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${brandName.toLowerCase().replace(/\s+/g, '-')}-${logo.style}.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const getBackgroundStyle = () => {
    if (viewMode === 'dark') return { background: '#111114', color: '#FAF7F0' };
    if (viewMode === 'light') return { background: '#FFFFFF', color: '#171513' };
    return { background: canvasColor, color: inkColor };
  };

  const filteredLogos = activeTab === 'all' ? logos : logos.filter((l) => l.style === activeTab);

  return (
    <div className="bg-[#FAF7F0] border-2 border-[#171513] rounded-2xl p-6 sm:p-8 shadow-poster">
      {/* Studio Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b-2 border-[#171513]">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="poster-tag bg-[#E4572E] text-white px-2.5 py-0.5 rounded-full font-bold">
              SECTION 01 // IDENTITY MARKS
            </span>
            <span className="text-xs font-mono text-[#6B6259]">4 VECTOR DIRECTIONS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-[#171513] tracking-tight">
            Vector Logo Directions
          </h2>
          <p className="text-sm text-[#5C544D] mt-1 max-w-xl font-sans">
            Bespoke vector SVG concepts crafted for multiple scale thresholds—from 16px favicons and stamps to architectural signage.
          </p>
        </div>

        {/* Surface preview controls */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center bg-[#EFECE1] border border-[#171513] rounded-lg p-1 text-xs font-mono">
            <button
              onClick={() => setViewMode('canvas')}
              className={`px-3 py-1 rounded transition-colors ${
                viewMode === 'canvas'
                  ? 'bg-[#171513] text-white font-bold'
                  : 'text-[#5C544D] hover:text-[#171513]'
              }`}
            >
              Brand Paper
            </button>
            <button
              onClick={() => setViewMode('dark')}
              className={`px-3 py-1 rounded flex items-center gap-1 transition-colors ${
                viewMode === 'dark'
                  ? 'bg-[#171513] text-white font-bold'
                  : 'text-[#5C544D] hover:text-[#171513]'
              }`}
            >
              <Moon className="w-3 h-3" /> Dark
            </button>
            <button
              onClick={() => setViewMode('light')}
              className={`px-3 py-1 rounded flex items-center gap-1 transition-colors ${
                viewMode === 'light'
                  ? 'bg-[#171513] text-white font-bold'
                  : 'text-[#5C544D] hover:text-[#171513]'
              }`}
            >
              <Sun className="w-3 h-3" /> White
            </button>
          </div>

          {onReroll && (
            <button
              onClick={onReroll}
              className="px-3.5 py-1.5 bg-white border border-[#171513] rounded-lg text-xs font-mono font-bold hover:bg-[#E4572E] hover:text-white transition-all flex items-center gap-1.5 shadow-poster-sm active:translate-x-0.5 active:translate-y-0.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Re-roll Marks
            </button>
          )}
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 my-6 overflow-x-auto pb-2 border-b border-[#D8D2C5]">
        <button
          onClick={() => setActiveTab('all')}
          className={`px-3 py-1 text-xs font-mono font-bold rounded-full transition-all ${
            activeTab === 'all'
              ? 'bg-[#171513] text-white'
              : 'bg-[#EFECE1] text-[#5C544D] hover:text-[#171513]'
          }`}
        >
          All Concepts ({logos.length})
        </button>
        {logos.map((logo) => (
          <button
            key={logo.id}
            onClick={() => setActiveTab(logo.style)}
            className={`px-3 py-1 text-xs font-mono font-bold rounded-full capitalize whitespace-nowrap transition-all ${
              activeTab === logo.style
                ? 'bg-[#E4572E] text-white'
                : 'bg-[#EFECE1] text-[#5C544D] hover:text-[#171513]'
            }`}
          >
            {logo.name}
          </button>
        ))}
      </div>

      {/* Logo Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredLogos.map((logo, index) => (
          <div
            key={logo.id}
            className="group bg-white border-2 border-[#171513] rounded-xl overflow-hidden shadow-poster-sm hover:shadow-poster transition-all flex flex-col justify-between"
          >
            {/* Top Bar */}
            <div className="p-3.5 border-b-2 border-[#171513] bg-[#EFECE1] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-[#171513] text-white text-[10px] font-mono flex items-center justify-center font-bold">
                  0{index + 1}
                </span>
                <span className="font-mono text-xs font-bold text-[#171513] tracking-wider uppercase">
                  {logo.name}
                </span>
              </div>
              <span className="text-[11px] font-mono text-[#E4572E] font-semibold bg-[#FAF7F0] border border-[#171513] px-2 py-0.5 rounded uppercase">
                {logo.style}
              </span>
            </div>

            {/* SVG Visual Stage */}
            <div
              className="p-8 sm:p-10 flex items-center justify-center min-h-[280px] transition-colors relative"
              style={getBackgroundStyle()}
            >
              <div
                className="w-full max-w-[240px] aspect-square transition-transform duration-300 group-hover:scale-105 drop-shadow-sm"
                dangerouslySetInnerHTML={{ __html: logo.svgMarkup }}
              />

              {/* Grid overlay lines on hover */}
              <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity border border-dashed border-[#171513]/20 m-4 rounded" />
            </div>

            {/* Concept Rationale & Action Bar */}
            <div className="p-4 bg-white border-t-2 border-[#171513] flex flex-col gap-3">
              <p className="text-xs text-[#5C544D] font-sans leading-relaxed">
                {logo.concept}
              </p>

              <div className="flex items-center justify-between pt-2 border-t border-[#EFECE1] gap-2">
                <span className="text-[11px] font-mono text-[#8C827A] flex items-center gap-1">
                  <Layers className="w-3 h-3" /> Scalable SVG
                </span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleCopySvg(logo)}
                    className="px-2.5 py-1 bg-[#EFECE1] border border-[#171513] rounded text-xs font-mono font-bold text-[#171513] hover:bg-[#171513] hover:text-white transition-colors flex items-center gap-1"
                    title="Copy raw SVG markup"
                  >
                    {copiedId === logo.id ? (
                      <>
                        <Check className="w-3 h-3 text-green-500" /> Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" /> Copy SVG
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => handleDownloadSvg(logo)}
                    className="px-2.5 py-1 bg-[#E4572E] text-white border border-[#171513] rounded text-xs font-mono font-bold hover:bg-[#C2411A] transition-colors flex items-center gap-1 shadow-sm"
                    title="Download SVG file"
                  >
                    <Download className="w-3 h-3" /> Download
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
