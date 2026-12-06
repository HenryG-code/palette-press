import React, { useState } from 'react';
import { FontPairing } from '@/lib/brand-engine';
import { Type, Sparkles, Sliders, ExternalLink, Copy, Check } from 'lucide-react';

interface TypographyStudioProps {
  pairing: FontPairing;
  pairingOptions: FontPairing[];
  onSelectPairing: (pairing: FontPairing) => void;
  brandName: string;
  tagline: string;
}

export const TypographyStudio: React.FC<TypographyStudioProps> = ({
  pairing,
  pairingOptions,
  onSelectPairing,
  brandName,
  tagline,
}) => {
  const [headlineText, setHeadlineText] = useState<string>(
    `${brandName}: ${tagline}`
  );
  const [bodyText, setBodyText] = useState<string>(
    'Every defining brand begins with an uncompromising visual point of view. We cast ideas in heavy type, geometric tension, and tactile color—creating identities built to command cultural respect rather than blend into polite digital neutrality.'
  );
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  const handleCopyGoogleFonts = () => {
    const importCode = `@import url('https://fonts.googleapis.com/css2?family=${pairing.displayFont.replace(/\s+/g, '+')}:wght@700;800&family=${pairing.bodyFont.replace(/\s+/g, '+')}:wght@400;500;600&display=swap');`;
    navigator.clipboard.writeText(importCode);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="bg-[#FAF7F0] border-2 border-[#171513] rounded-2xl p-6 sm:p-8 shadow-poster">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b-2 border-[#171513]">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="poster-tag bg-[#171513] text-white px-2.5 py-0.5 rounded-full font-bold">
              SECTION 03 // EDITORIAL TYPESETTING
            </span>
            <span className="text-xs font-mono text-[#6B6259]">LIVE SPECIMEN SHEET</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-[#171513] tracking-tight">
            Typography System & Pairings
          </h2>
          <p className="text-sm text-[#5C544D] mt-1 max-w-xl font-sans">
            Curated type hierarchies establishing optical tension between bold display letterforms and utilitarian text faces.
          </p>
        </div>

        {/* Copy CSS import */}
        <button
          onClick={handleCopyGoogleFonts}
          className="px-3.5 py-1.5 bg-white border border-[#171513] rounded-lg text-xs font-mono font-bold text-[#171513] hover:bg-[#E4572E] hover:text-white transition-all flex items-center gap-1.5 shadow-poster-sm"
        >
          {copiedLink ? (
            <>
              <Check className="w-3.5 h-3.5 text-green-600" /> CSS Import Copied!
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" /> Copy Font CSS @import
            </>
          )}
        </button>
      </div>

      {/* Pairing Selector Pills */}
      <div className="flex flex-wrap gap-2.5 my-6">
        {pairingOptions.map((option) => {
          const isSelected = option.id === pairing.id;
          return (
            <button
              key={option.id}
              onClick={() => onSelectPairing(option)}
              className={`px-4 py-2.5 rounded-xl border-2 transition-all flex items-center gap-3 text-left ${
                isSelected
                  ? 'border-[#E4572E] bg-white shadow-poster-sm'
                  : 'border-[#171513]/30 bg-[#EFECE1]/50 hover:border-[#171513] hover:bg-white'
              }`}
            >
              <Type className={`w-4 h-4 ${isSelected ? 'text-[#E4572E]' : 'text-[#6B6259]'}`} />
              <div>
                <span className="font-mono text-xs font-bold block text-[#171513]">
                  {option.title}
                </span>
                <span className="text-[11px] text-[#5C544D]">
                  {option.displayFont} + {option.bodyFont}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Specimen Showcase Board */}
      <div className="bg-white border-2 border-[#171513] rounded-xl overflow-hidden shadow-poster-sm">
        {/* Specimen Top Rationale Bar */}
        <div className="p-4 bg-[#EFECE1] border-b-2 border-[#171513] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#E4572E]" />
            <span className="font-mono font-bold text-[#171513]">
              Active Pairing: {pairing.displayFont} / {pairing.bodyFont}
            </span>
          </div>
          <div className="font-mono text-[#6B6259] text-[11px]">
            {pairing.suggestedTracking}
          </div>
        </div>

        {/* Specimen Body with Live Editable Fields */}
        <div className="p-6 sm:p-10 space-y-8">
          {/* Display Headline */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px] font-mono text-[#8C827A] border-b border-[#EFECE1] pb-1">
              <span>DISPLAY HEADLINE // {pairing.displayFont} 800</span>
              <span className="text-[#E4572E]">EDITABLE ON CLICK</span>
            </div>
            <textarea
              value={headlineText}
              onChange={(e) => setHeadlineText(e.target.value)}
              rows={2}
              style={{ fontFamily: pairing.displayFontFamily }}
              className="w-full text-3xl sm:text-5xl font-extrabold text-[#171513] tracking-tight leading-[1.1] bg-transparent border-b-2 border-transparent hover:border-[#E4572E] focus:border-[#E4572E] focus:outline-none resize-none transition-colors"
              placeholder="Enter headline..."
            />
          </div>

          {/* Subhead and Lead Scale */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#EFECE1]">
            <div className="space-y-2">
              <span className="text-[11px] font-mono text-[#8C827A] block border-b border-[#EFECE1] pb-1">
                EDITORIAL SUBHEAD // {pairing.displayFont} 600
              </span>
              <h3
                style={{ fontFamily: pairing.displayFontFamily }}
                className="text-xl sm:text-2xl font-bold text-[#171513]"
              >
                The Architecture of Cultural Gravitas
              </h3>
            </div>

            <div className="space-y-2">
              <span className="text-[11px] font-mono text-[#8C827A] block border-b border-[#EFECE1] pb-1">
                MONO METADATA SPEC // {pairing.accentFont}
              </span>
              <div
                style={{ fontFamily: pairing.accentFontFamily }}
                className="text-xs font-mono text-[#E4572E] tracking-wider leading-relaxed bg-[#FAF7F0] p-3 rounded border border-[#171513]"
              >
                SPEC. REF: {brandName} // VOL. 2025<br />
                OPTICAL KERNING: OPTICAL_TIGHT<br />
                GLYPH SET: LATIN PRO + EXTENDED NUMERALS
              </div>
            </div>
          </div>

          {/* Body Prose Playground */}
          <div className="space-y-2 pt-4 border-t border-[#EFECE1]">
            <div className="flex items-center justify-between text-[11px] font-mono text-[#8C827A] border-b border-[#EFECE1] pb-1">
              <span>BODY COPY PLAYGROUND // {pairing.bodyFont} 400</span>
              <span className="text-[#E4572E]">EDITABLE BODY PROSE</span>
            </div>
            <textarea
              value={bodyText}
              onChange={(e) => setBodyText(e.target.value)}
              rows={3}
              style={{ fontFamily: pairing.bodyFontFamily }}
              className="w-full text-base sm:text-lg text-[#2E2A27] leading-relaxed bg-transparent border-b-2 border-transparent hover:border-[#E4572E] focus:border-[#E4572E] focus:outline-none resize-none transition-colors"
              placeholder="Enter body text..."
            />
          </div>

          {/* Optical Size Scale */}
          <div className="pt-4 border-t border-[#EFECE1]">
            <span className="text-[11px] font-mono text-[#8C827A] block mb-3">
              NUMERAL & ALPHABET SCALE // {pairing.displayFont}
            </span>
            <div
              style={{ fontFamily: pairing.displayFontFamily }}
              className="text-2xl sm:text-3xl font-extrabold tracking-widest text-[#171513] overflow-x-auto whitespace-nowrap py-1"
            >
              A B C D E F G H I J K L M N O P Q R S T U V W X Y Z
            </div>
            <div
              style={{ fontFamily: pairing.accentFontFamily }}
              className="text-sm font-mono text-[#6B6259] tracking-widest overflow-x-auto whitespace-nowrap pt-2"
            >
              0 1 2 3 4 5 6 7 8 9 & ! ? # @ % / [ ] ★ ✦ •
            </div>
          </div>

          {/* Rationale Footer Callout */}
          <div className="p-4 bg-[#FAF7F0] border border-[#171513] rounded-lg">
            <h4 className="font-mono text-xs font-bold text-[#E4572E] uppercase tracking-wider mb-1">
              Why this pairing works:
            </h4>
            <p className="text-xs text-[#5C544D] font-sans leading-relaxed">
              {pairing.rationale}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
