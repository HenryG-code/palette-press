import React, { useState } from 'react';
import { BrandPalette, ColorSwatch } from '@/lib/brand-engine';
import { Copy, Check, Palette, Sparkles, SlidersHorizontal, Code } from 'lucide-react';

interface PaletteStudioProps {
  palettes: BrandPalette[];
  activePaletteId: string;
  onSelectPalette: (paletteId: string) => void;
  onShuffle?: () => void;
}

export const PaletteStudio: React.FC<PaletteStudioProps> = ({
  palettes,
  activePaletteId,
  onSelectPalette,
  onShuffle,
}) => {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [copiedCss, setCopiedCss] = useState<boolean>(false);

  const activePalette = palettes.find((p) => p.id === activePaletteId) || palettes[0];

  const handleCopyHex = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1800);
  };

  const handleCopyCssVariables = () => {
    const cssVars = activePalette.swatches
      .map(
        (s) =>
          `  --color-${s.role.toLowerCase()}: ${s.hex}; /* ${s.name} */`
      )
      .join('\n');
    const fullBlock = `:root {\n${cssVars}\n}`;
    navigator.clipboard.writeText(fullBlock);
    setCopiedCss(true);
    setTimeout(() => setCopiedCss(false), 2000);
  };

  return (
    <div className="bg-[#FAF7F0] border-2 border-[#171513] rounded-2xl p-6 sm:p-8 shadow-poster">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b-2 border-[#171513]">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="poster-tag bg-[#171513] text-white px-2.5 py-0.5 rounded-full font-bold">
              SECTION 02 // CHROMATIC HARMONY
            </span>
            <span className="text-xs font-mono text-[#6B6259]">4 CURATED PALETTES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-[#171513] tracking-tight">
            Color Palettes & Swatch System
          </h2>
          <p className="text-sm text-[#5C544D] mt-1 max-w-xl font-sans">
            Engineered contrast hierarchies designed to pop off textured paper and shine across retina displays.
          </p>
        </div>

        {/* Global actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopyCssVariables}
            className="px-3 py-1.5 bg-white border border-[#171513] rounded-lg text-xs font-mono font-bold text-[#171513] hover:bg-[#EFECE1] transition-all flex items-center gap-1.5 shadow-poster-sm"
          >
            {copiedCss ? (
              <>
                <Check className="w-3.5 h-3.5 text-green-600" /> CSS Copied!
              </>
            ) : (
              <>
                <Code className="w-3.5 h-3.5" /> Export CSS Variables
              </>
            )}
          </button>

          {onShuffle && (
            <button
              onClick={onShuffle}
              className="px-3.5 py-1.5 bg-[#E4572E] text-white border border-[#171513] rounded-lg text-xs font-mono font-bold hover:bg-[#C2411A] transition-all flex items-center gap-1.5 shadow-poster-sm active:translate-x-0.5 active:translate-y-0.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Tweak Tones
            </button>
          )}
        </div>
      </div>

      {/* Palette Selector Pills */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 my-6">
        {palettes.map((palette) => {
          const isSelected = palette.id === activePalette.id;
          return (
            <button
              key={palette.id}
              onClick={() => onSelectPalette(palette.id)}
              className={`text-left p-3.5 rounded-xl border-2 transition-all flex flex-col justify-between ${
                isSelected
                  ? 'border-[#E4572E] bg-white shadow-poster-sm'
                  : 'border-[#171513]/40 bg-[#EFECE1]/60 hover:border-[#171513] hover:bg-white'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#171513]">
                  {palette.name}
                </span>
                {isSelected && (
                  <span className="w-2 h-2 rounded-full bg-[#E4572E] animate-pulse" />
                )}
              </div>

              {/* 5-stripe preview mini-bar */}
              <div className="h-4 w-full rounded-md overflow-hidden flex border border-[#171513]">
                {palette.swatches.map((swatch, i) => (
                  <div
                    key={i}
                    className="flex-1 h-full"
                    style={{ backgroundColor: swatch.hex }}
                    title={`${swatch.name}: ${swatch.hex}`}
                  />
                ))}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Palette Banner */}
      <div className="mb-6 p-4 bg-white border-2 border-[#171513] rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Palette className="w-4 h-4 text-[#E4572E]" />
            <h3 className="font-display font-bold text-lg text-[#171513]">
              Active Scheme: {activePalette.name}
            </h3>
          </div>
          <p className="text-xs text-[#5C544D] font-sans mt-0.5">
            {activePalette.description}
          </p>
        </div>

        <span className="text-[11px] font-mono text-[#171513] bg-[#EFECE1] border border-[#171513] px-2.5 py-1 rounded">
          CLICK ANY SWATCH TO COPY HEX
        </span>
      </div>

      {/* Swatch Detail Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {activePalette.swatches.map((swatch) => {
          const isCopied = copiedHex === swatch.hex;
          return (
            <div
              key={swatch.name}
              onClick={() => handleCopyHex(swatch.hex)}
              className="group cursor-pointer bg-white border-2 border-[#171513] rounded-xl overflow-hidden shadow-poster-sm hover:shadow-poster transition-all flex flex-col"
            >
              {/* Massive Swatch Color Block */}
              <div
                className="h-32 sm:h-36 w-full relative p-3 flex flex-col justify-between border-b-2 border-[#171513] transition-transform group-hover:scale-[1.02]"
                style={{ backgroundColor: swatch.hex }}
              >
                {/* Role Pill */}
                <span className="self-start text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded shadow-sm border border-[#171513]"
                  style={{
                    backgroundColor: '#FFFFFF',
                    color: '#171513',
                  }}
                >
                  {swatch.role}
                </span>

                {/* Hover Copy Indicator */}
                <div className="self-end bg-[#171513] text-white text-[11px] font-mono font-bold px-2 py-1 rounded flex items-center gap-1 shadow-md opacity-90 group-hover:opacity-100 transition-opacity">
                  {isCopied ? (
                    <>
                      <Check className="w-3 h-3 text-green-400" /> Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" /> {swatch.hex}
                    </>
                  )}
                </div>
              </div>

              {/* Swatch Metadata */}
              <div className="p-3.5 bg-white flex flex-col gap-1.5 flex-1 justify-between">
                <div>
                  <h4 className="font-display font-bold text-sm text-[#171513] leading-snug">
                    {swatch.name}
                  </h4>
                  <p className="font-mono text-xs text-[#5C544D] mt-0.5">
                    {swatch.rgb}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#EFECE1] flex items-center justify-between text-[10px] font-mono">
                                  <span className="text-[#8C827A]">WCAG Contrast</span>
                                  <span
                                    className={`font-bold px-1.5 py-0.5 rounded ${
                                      swatch.contrastOnLight === 'pass'
                                        ? 'bg-green-100 text-green-800'
                                        : 'bg-amber-100 text-amber-800'
                                    }`}
                                  >
                                    AA Tested
                                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
