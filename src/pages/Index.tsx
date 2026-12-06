import React, { useState, useEffect } from 'react';
import {
  generateBrandKit,
  BrandKit,
  PRESET_IDEAS,
  BrandPalette,
  FontPairing,
  generateLogoDirections,
} from '@/lib/brand-engine';
import { LogoStudio } from '@/components/LogoStudio';
import { PaletteStudio } from '@/components/PaletteStudio';
import { TypographyStudio } from '@/components/TypographyStudio';
import { SocialStudio } from '@/components/SocialStudio';
import {
  Sparkles,
  Printer,
  Download,
  Bookmark,
  BookmarkCheck,
  History,
  Trash2,
  X,
  Share2,
  Check,
  RotateCcw,
  SlidersHorizontal,
  Compass,
  ArrowRight,
} from 'lucide-react';

const SAVED_STORAGE_KEY = 'palette_press_saved_kits_v1';

export default function Index() {
  const [ideaInput, setIdeaInput] = useState<string>(
    'A specialty espresso roastery and natural wine bar using single-origin beans and volcanic terroir.'
  );
  const [customBrandName, setCustomBrandName] = useState<string>('');
  const [showAdvanced, setShowAdvanced] = useState<boolean>(false);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [savedKits, setSavedKits] = useState<BrandKit[]>([]);
  const [isArchiveOpen, setIsArchiveOpen] = useState<boolean>(false);
  const [copiedShare, setCopiedShare] = useState<boolean>(false);

  // Active Brand Kit
  const [currentKit, setCurrentKit] = useState<BrandKit>(() =>
    generateBrandKit(
      'A specialty espresso roastery and natural wine bar using single-origin beans and volcanic terroir.'
    )
  );

  // Load saved kits from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(SAVED_STORAGE_KEY);
      if (stored) {
        setSavedKits(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to load saved kits:', e);
    }
  }, []);

  // Save to localStorage when savedKits changes
  const updateSavedKits = (kits: BrandKit[]) => {
    setSavedKits(kits);
    try {
      localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(kits));
    } catch (e) {
      console.error('Failed to persist kits:', e);
    }
  };

  const handleGenerate = (ideaToUse?: string, brandNameToUse?: string) => {
    const text = ideaToUse !== undefined ? ideaToUse : ideaInput;
    if (!text.trim()) return;

    setIsGenerating(true);
    // Smooth micro-transition
    setTimeout(() => {
      const newKit = generateBrandKit(text, brandNameToUse !== undefined ? brandNameToUse : customBrandName);
      setCurrentKit(newKit);
      setIsGenerating(false);

      // Smooth scroll to kit
      const el = document.getElementById('brand-board');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 280);
  };

  const handleSelectPalette = (paletteId: string) => {
    const active = currentKit.palettes.find((p) => p.id === paletteId) || currentKit.palettes[0];
    const primary = active.swatches.find((s) => s.role === 'Primary')?.hex || '#E4572E';
    const ink = active.swatches.find((s) => s.role === 'Ink')?.hex || '#171513';
    const canvas = active.swatches.find((s) => s.role === 'Canvas')?.hex || '#FAF7F0';

    const updatedLogos = generateLogoDirections(currentKit.brandName, primary, ink, canvas);

    setCurrentKit((prev) => ({
      ...prev,
      activePaletteId: paletteId,
      logoDirections: updatedLogos,
    }));
  };

  const handleSelectFontPairing = (pairing: FontPairing) => {
    setCurrentKit((prev) => ({
      ...prev,
      fontPairing: pairing,
    }));
  };

  const handleRerollLogos = () => {
    const active =
      currentKit.palettes.find((p) => p.id === currentKit.activePaletteId) || currentKit.palettes[0];
    const primary = active.swatches.find((s) => s.role === 'Primary')?.hex || '#E4572E';
    const ink = active.swatches.find((s) => s.role === 'Ink')?.hex || '#171513';
    const canvas = active.swatches.find((s) => s.role === 'Canvas')?.hex || '#FAF7F0';

    const newLogos = generateLogoDirections(currentKit.brandName, primary, ink, canvas);
    setCurrentKit((prev) => ({
      ...prev,
      logoDirections: newLogos,
    }));
  };

  const handleShuffleKit = () => {
    // Quick tone shuffle with varied timestamp seed
    const pseudoIdea = `${currentKit.businessIdea} ${Date.now()}`;
    const fresh = generateBrandKit(pseudoIdea, currentKit.brandName);
    setCurrentKit((prev) => ({
      ...prev,
      palettes: fresh.palettes,
      logoDirections: fresh.logoDirections,
      socialPosts: fresh.socialPosts,
    }));
  };

  const isCurrentKitSaved = savedKits.some((k) => k.brandName === currentKit.brandName);

  const toggleSaveKit = () => {
    if (isCurrentKitSaved) {
      const filtered = savedKits.filter((k) => k.id !== currentKit.id && k.brandName !== currentKit.brandName);
      updateSavedKits(filtered);
    } else {
      updateSavedKits([currentKit, ...savedKits]);
    }
  };

  const handleExportJson = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(currentKit, null, 2));
    const dlAnchor = document.createElement('a');
    dlAnchor.setAttribute('href', dataStr);
    dlAnchor.setAttribute('download', `${currentKit.brandName.toLowerCase().replace(/\s+/g, '-')}-brand-kit.json`);
    dlAnchor.click();
  };

  const handleShareSummary = () => {
    const summary = `Brand Kit: ${currentKit.brandName}\nTagline: ${currentKit.tagline}\nIndustry: ${currentKit.industry}\nArchetype: ${currentKit.archetype}\nCreated with Palette Press`;
    navigator.clipboard.writeText(summary);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2000);
  };

  const activePalette =
    currentKit.palettes.find((p) => p.id === currentKit.activePaletteId) || currentKit.palettes[0];
  const primaryBrandColor = activePalette.swatches.find((s) => s.role === 'Primary')?.hex || '#E4572E';

  return (
    <div className="min-h-screen bg-[#F8F5EE] text-[#171513] pb-24">
      {/* Editorial Navigation Banner */}
      <header className="sticky top-0 z-40 bg-[#F8F5EE]/95 backdrop-blur-md border-b-2 border-[#171513] no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
          {/* Brand Mark Wordmark */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 sm:w-10 sm:h-10 bg-[#E4572E] border-2 border-[#171513] rounded-lg shadow-poster-sm flex items-center justify-center font-display font-black text-white text-lg">
              P
            </div>
            <div>
              <span className="font-display font-extrabold text-xl sm:text-2xl tracking-tight text-[#171513] block leading-none">
                PALETTE PRESS
              </span>
              <span className="font-mono text-[10px] text-[#6B6259] tracking-widest uppercase block mt-0.5">
                EDITORIAL BRAND ATELIER // SPEC NO. 2025
              </span>
            </div>
          </div>

          {/* Nav Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setIsArchiveOpen(true)}
              className="px-3 sm:px-4 py-2 bg-white border-2 border-[#171513] rounded-xl text-xs sm:text-sm font-mono font-bold text-[#171513] hover:bg-[#EFECE1] transition-all flex items-center gap-2 shadow-poster-sm active:translate-x-0.5 active:translate-y-0.5"
            >
              <History className="w-4 h-4 text-[#E4572E]" />
              <span>Saved Kits</span>
              {savedKits.length > 0 && (
                <span className="px-1.5 py-0.2 bg-[#E4572E] text-white rounded-full text-[10px] font-bold">
                  {savedKits.length}
                </span>
              )}
            </button>

            <button
              onClick={() => window.print()}
              className="hidden sm:flex px-3.5 py-2 bg-[#171513] text-white border-2 border-[#171513] rounded-xl text-xs sm:text-sm font-mono font-bold hover:bg-[#2B2724] transition-all items-center gap-2 shadow-poster-sm"
              title="Print Brand Identity Board to PDF"
            >
              <Printer className="w-4 h-4 text-[#FAF7F0]" />
              <span>Print Guide</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section & Input Studio */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-10 sm:pt-16 pb-12 sm:pb-16 no-print">
        {/* Poster Top Pill */}
        <div className="flex items-center justify-center gap-2 mb-4">
          <span className="poster-tag bg-[#171513] text-[#FAF7F0] px-3 py-1 rounded-full font-bold">
            FOUNDRY ENGINE V3.4
          </span>
          <span className="text-xs font-mono text-[#5C544D]">INSTANT CHROMATIC SYNTHESIS</span>
        </div>

        {/* Dramatic Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-display font-black text-center text-[#171513] tracking-tight leading-[1.05] max-w-4xl mx-auto">
          Set your business idea in <span className="text-[#E4572E] italic underline decoration-4 underline-offset-4">heavy type</span> &amp; bold color.
        </h1>

        <p className="text-center text-sm sm:text-lg text-[#5C544D] font-sans max-w-2xl mx-auto mt-4 leading-relaxed">
          Transform any concept into full vector logo directions, four curated chromatic palettes, typography pairings, and ready-to-publish social assets.
        </p>

        {/* Interactive Idea Input Chamber */}
        <div className="mt-8 sm:mt-10 bg-white border-2 border-[#171513] rounded-2xl p-4 sm:p-6 shadow-poster-lg">
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-mono font-bold uppercase tracking-wider text-[#171513]">
                  1. Describe Your Business or Brand Concept
                </label>
                <button
                  type="button"
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  className="text-xs font-mono text-[#E4572E] hover:underline flex items-center gap-1 font-semibold"
                >
                  <SlidersHorizontal className="w-3 h-3" />
                  {showAdvanced ? 'Hide Custom Name' : 'Set Custom Brand Name'}
                </button>
              </div>

              <textarea
                value={ideaInput}
                onChange={(e) => setIdeaInput(e.target.value)}
                rows={3}
                placeholder="e.g. An architectural Japanese raw denim atelier with zero-waste lifetime repairs..."
                className="w-full p-3 sm:p-4 bg-[#F8F5EE] border-2 border-[#171513] rounded-xl text-sm sm:text-base font-sans text-[#171513] focus:outline-none focus:border-[#E4572E] focus:ring-2 focus:ring-[#E4572E]/20 transition-all resize-none"
              />
            </div>

            {/* Optional Custom Brand Name Input */}
            {showAdvanced && (
              <div className="p-3 bg-[#FAF7F0] border border-[#171513] rounded-xl flex flex-col sm:flex-row sm:items-center gap-3">
                <div className="flex-1">
                  <label className="block text-[11px] font-mono font-bold text-[#171513] uppercase mb-1">
                    Custom Brand Name (Optional)
                  </label>
                  <input
                    type="text"
                    value={customBrandName}
                    onChange={(e) => setCustomBrandName(e.target.value)}
                    placeholder="e.g. ATELIER KERN"
                    className="w-full px-3 py-1.5 bg-white border border-[#171513] rounded-lg text-sm font-display font-bold uppercase text-[#171513] focus:outline-none focus:border-[#E4572E]"
                  />
                </div>
                <div className="text-[11px] text-[#6B6259] sm:max-w-xs font-sans">
                  Leave blank to allow our generative name engine to invent an archetype-matched name.
                </div>
              </div>
            )}

            {/* Action Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
              <div className="flex items-center gap-1.5 text-xs font-mono text-[#6B6259]">
                <Sparkles className="w-3.5 h-3.5 text-[#E4572E]" />
                <span>Zero AI rate limits • 100% Client-Side Engine</span>
              </div>

              <button
                type="button"
                onClick={() => handleGenerate()}
                disabled={isGenerating || !ideaInput.trim()}
                className="w-full sm:w-auto px-6 py-3.5 bg-[#E4572E] text-white border-2 border-[#171513] rounded-xl text-sm font-mono font-bold hover:bg-[#C2411A] transition-all flex items-center justify-center gap-2 shadow-poster active:translate-x-1 active:translate-y-1 disabled:opacity-50"
              >
                {isGenerating ? (
                  <>
                    <RotateCcw className="w-4 h-4 animate-spin" />
                    <span>PRESSING BRAND KIT...</span>
                  </>
                ) : (
                  <>
                    <span>PRESS BRAND KIT</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Quick Inspiration Presets */}
        <div className="mt-6">
          <div className="text-xs font-mono font-bold text-[#6B6259] uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5" />
            <span>Or test a curated studio concept:</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {PRESET_IDEAS.map((preset) => (
              <button
                key={preset.title}
                type="button"
                onClick={() => {
                  setIdeaInput(preset.idea);
                  handleGenerate(preset.idea);
                }}
                className="px-3 py-1.5 bg-[#EFECE1] hover:bg-white border border-[#171513] rounded-lg text-xs font-mono font-semibold text-[#171513] transition-all shadow-sm hover:shadow-poster-sm active:translate-x-0.5 active:translate-y-0.5"
              >
                {preset.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Generated Brand Board Header & Toolbar */}
      <main id="brand-board" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Brand Identity Specimen Banner */}
        <div className="bg-white border-2 border-[#171513] rounded-2xl p-6 sm:p-10 shadow-poster-lg">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 border-b-2 border-[#171513]">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="text-xs font-mono font-bold text-white px-3 py-0.5 rounded-full uppercase"
                  style={{ backgroundColor: primaryBrandColor }}
                >
                  {currentKit.archetype}
                </span>
                <span className="text-xs font-mono text-[#6B6259] bg-[#EFECE1] border border-[#171513] px-2.5 py-0.5 rounded">
                  {currentKit.industry}
                </span>
                <span className="text-xs font-mono text-[#6B6259]">
                  PRESS DATE: {currentKit.createdAt}
                </span>
              </div>

              <h2
                className="text-4xl sm:text-6xl font-black tracking-tight text-[#171513]"
                style={{ fontFamily: currentKit.fontPairing.displayFontFamily }}
              >
                {currentKit.brandName}
              </h2>

              <p className="text-lg sm:text-xl font-medium text-[#5C544D] font-sans italic">
                "{currentKit.tagline}"
              </p>
            </div>

            {/* Quick Utility Actions */}
            <div className="flex flex-wrap items-center gap-2.5 no-print">
              <button
                onClick={handleShuffleKit}
                className="px-3.5 py-2 bg-white border border-[#171513] rounded-xl text-xs font-mono font-bold hover:bg-[#EFECE1] transition-all flex items-center gap-1.5 shadow-poster-sm"
                title="Shuffle variations"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#E4572E]" />
                <span>Shuffle Kit</span>
              </button>

              <button
                onClick={toggleSaveKit}
                className={`px-3.5 py-2 border border-[#171513] rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-1.5 shadow-poster-sm ${
                  isCurrentKitSaved
                    ? 'bg-[#E4572E] text-white hover:bg-[#C2411A]'
                    : 'bg-white text-[#171513] hover:bg-[#EFECE1]'
                }`}
              >
                {isCurrentKitSaved ? (
                  <>
                    <BookmarkCheck className="w-3.5 h-3.5" />
                    <span>Saved to Archive</span>
                  </>
                ) : (
                  <>
                    <Bookmark className="w-3.5 h-3.5" />
                    <span>Save Kit</span>
                  </>
                )}
              </button>

              <button
                onClick={handleExportJson}
                className="px-3.5 py-2 bg-white border border-[#171513] rounded-xl text-xs font-mono font-bold hover:bg-[#EFECE1] transition-all flex items-center gap-1.5 shadow-poster-sm"
              >
                <Download className="w-3.5 h-3.5" />
                <span>JSON Specs</span>
              </button>

              <button
                onClick={handleShareSummary}
                className="px-3.5 py-2 bg-white border border-[#171513] rounded-xl text-xs font-mono font-bold hover:bg-[#EFECE1] transition-all flex items-center gap-1.5 shadow-poster-sm"
              >
                {copiedShare ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-green-600" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" />
                    <span>Copy Summary</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Mission & Brand Narrative */}
          <div className="pt-6 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <div className="space-y-1">
              <span className="text-[11px] font-mono text-[#8C827A] uppercase font-bold block">
                VIBE &amp; AESTHETIC CODE
              </span>
              <p className="text-xs text-[#171513] font-sans font-medium">
                {currentKit.vibe}
              </p>
            </div>

            <div className="md:col-span-2 space-y-1">
              <span className="text-[11px] font-mono text-[#8C827A] uppercase font-bold block">
                CULTURAL MISSION STATEMENT
              </span>
              <p className="text-xs text-[#5C544D] font-sans leading-relaxed">
                {currentKit.mission}
              </p>
            </div>
          </div>
        </div>

        {/* 1. Vector Logo Directions Studio */}
        <LogoStudio
          logos={currentKit.logoDirections}
          brandName={currentKit.brandName}
          primaryColor={primaryBrandColor}
          inkColor={activePalette.swatches.find((s) => s.role === 'Ink')?.hex || '#171513'}
          canvasColor={activePalette.swatches.find((s) => s.role === 'Canvas')?.hex || '#FAF7F0'}
          onReroll={handleRerollLogos}
        />

        {/* 2. Color Palettes & Swatches Studio */}
        <PaletteStudio
          palettes={currentKit.palettes}
          activePaletteId={currentKit.activePaletteId}
          onSelectPalette={handleSelectPalette}
          onShuffle={handleShuffleKit}
        />

        {/* 3. Typography System Studio */}
        <TypographyStudio
          pairing={currentKit.fontPairing}
          pairingOptions={currentKit.fontPairingOptions}
          onSelectPairing={handleSelectFontPairing}
          brandName={currentKit.brandName}
          tagline={currentKit.tagline}
        />

        {/* 4. Applied Social Media & Feed Studio */}
        <SocialStudio
          posts={currentKit.socialPosts}
          activePalette={activePalette}
          fontPairing={currentKit.fontPairing}
          logo={currentKit.logoDirections[0]}
          brandName={currentKit.brandName}
        />
      </main>

      {/* Saved Brand Kits Drawer / Modal */}
      {isArchiveOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm no-print">
          <div className="bg-[#FAF7F0] border-2 border-[#171513] rounded-2xl w-full max-w-2xl max-h-[85vh] overflow-hidden flex flex-col shadow-poster-lg animate-in fade-in zoom-in-95">
            {/* Modal Header */}
            <div className="p-4 sm:p-5 bg-[#EFECE1] border-b-2 border-[#171513] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <History className="w-5 h-5 text-[#E4572E]" />
                <h3 className="font-display font-extrabold text-xl text-[#171513]">
                  Brand Identity Archive ({savedKits.length})
                </h3>
              </div>
              <button
                onClick={() => setIsArchiveOpen(false)}
                className="p-1.5 rounded-lg border border-[#171513] bg-white hover:bg-[#171513] hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* List */}
            <div className="p-4 sm:p-6 overflow-y-auto space-y-3 flex-1">
              {savedKits.length === 0 ? (
                <div className="text-center py-12 text-[#6B6259]">
                  <Bookmark className="w-10 h-10 mx-auto text-[#D8D2C5] mb-2" />
                  <p className="font-mono text-sm font-bold text-[#171513]">No saved brand kits yet</p>
                  <p className="text-xs text-[#8C827A] mt-1">
                    Click "Save Kit" on any generated brand to pin it into your local studio archive.
                  </p>
                </div>
              ) : (
                savedKits.map((kit) => (
                  <div
                    key={kit.id}
                    className="p-4 bg-white border-2 border-[#171513] rounded-xl flex items-center justify-between gap-4 shadow-poster-sm hover:shadow-poster transition-all"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-display font-extrabold text-lg text-[#171513]">
                          {kit.brandName}
                        </span>
                        <span className="text-[10px] font-mono bg-[#EFECE1] border border-[#171513] px-2 py-0.5 rounded uppercase">
                          {kit.industry}
                        </span>
                      </div>
                      <p className="text-xs text-[#5C544D] font-sans line-clamp-1 italic">
                        "{kit.tagline}"
                      </p>

                      {/* Mini color bar */}
                      <div className="flex gap-1 pt-1">
                        {kit.palettes[0].swatches.map((s, idx) => (
                          <div
                            key={idx}
                            className="w-4 h-4 rounded border border-[#171513]"
                            style={{ backgroundColor: s.hex }}
                            title={s.name}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setCurrentKit(kit);
                          setIdeaInput(kit.businessIdea);
                          setCustomBrandName('');
                          setShowAdvanced(false);
                          setIsArchiveOpen(false);
                        }}
                        className="px-3 py-1.5 bg-[#E4572E] text-white border border-[#171513] rounded-lg text-xs font-mono font-bold hover:bg-[#C2411A] transition-colors"
                      >
                        Load Kit
                      </button>

                      <button
                        onClick={() => {
                          const updated = savedKits.filter((k) => k.id !== kit.id);
                          updateSavedKits(updated);
                        }}
                        className="p-1.5 text-[#8C827A] hover:text-red-600 transition-colors"
                        title="Delete from archive"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-[#EFECE1] border-t-2 border-[#171513] flex justify-end">
              <button
                onClick={() => setIsArchiveOpen(false)}
                className="px-4 py-2 bg-white border border-[#171513] rounded-lg text-xs font-mono font-bold text-[#171513] hover:bg-[#171513] hover:text-white transition-colors"
              >
                Close Archive
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 pt-8 border-t-2 border-[#171513] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#6B6259] no-print">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 bg-[#E4572E] rounded-full" />
          <span>PALETTE PRESS // EDITORIAL BRAND KIT STUDIO</span>
        </div>
        <p>Built with React, TypeScript &amp; Bold Studio Poster Aesthetics.</p>
      </footer>
    </div>
  );
}
