import React, { useState } from 'react';
import { SocialPost, BrandPalette, FontPairing, LogoDirection } from '@/lib/brand-engine';
import { Share2, Copy, Check, Sparkles, Moon, Sun, ArrowUpRight, Heart, MessageCircle, Bookmark, Send } from 'lucide-react';

interface SocialStudioProps {
  posts: SocialPost[];
  activePalette: BrandPalette;
  fontPairing: FontPairing;
  logo: LogoDirection;
  brandName: string;
  tagline: string;
}

export const SocialStudio: React.FC<SocialStudioProps> = ({
  posts,
  activePalette,
  fontPairing,
  logo,
  brandName,
  tagline,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [themeMode, setThemeMode] = useState<'brand' | 'dark' | 'light'>('brand');
  const [activeTab, setActiveTab] = useState<string>('all');

  // Extract color roles
  const primaryColor = activePalette.swatches.find((s) => s.role === 'Primary')?.hex || '#E4572E';
  const accentColor = activePalette.swatches.find((s) => s.role === 'Accent')?.hex || '#F4A261';
  const canvasColor = activePalette.swatches.find((s) => s.role === 'Canvas')?.hex || '#FAF7F0';
  const inkColor = activePalette.swatches.find((s) => s.role === 'Ink')?.hex || '#171513';
  const neutralColor = activePalette.swatches.find((s) => s.role === 'Neutral')?.hex || '#EFECE1';

  const getCardTheme = () => {
    if (themeMode === 'dark') {
      return {
        bg: '#141416',
        text: '#F8F6F0',
        muted: '#9E9A93',
        border: '#2C2B30',
        cardBg: '#1E1E24',
        accentBg: primaryColor,
      };
    }
    if (themeMode === 'light') {
      return {
        bg: '#FFFFFF',
        text: '#171513',
        muted: '#6B6259',
        border: '#E8E3D8',
        cardBg: '#F8F6F0',
        accentBg: primaryColor,
      };
    }
    // Brand canvas
    return {
      bg: canvasColor,
      text: inkColor,
      muted: '#6B6259',
      border: inkColor,
      cardBg: neutralColor,
      accentBg: primaryColor,
    };
  };

  const cardColors = getCardTheme();

  const handleCopyCaption = (post: SocialPost) => {
    const textToCopy = `${post.title}\n\n${post.subtitle}\n\n${post.cta}\n\n${post.hashtags.join(' ')}`;
    navigator.clipboard.writeText(textToCopy);
    setCopiedId(post.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredPosts = activeTab === 'all' ? posts : posts.filter((p) => p.format === activeTab);

  return (
    <div className="bg-[#FAF7F0] border-2 border-[#171513] rounded-2xl p-6 sm:p-8 shadow-poster">
      {/* Studio Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b-2 border-[#171513]">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="poster-tag bg-[#E4572E] text-white px-2.5 py-0.5 rounded-full font-bold">
              SECTION 04 // EDITORIAL SOCIAL ASSETS
            </span>
            <span className="text-xs font-mono text-[#6B6259]">4 APPLIED FORMATS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-[#171513] tracking-tight">
            Sample Social Posts & Marketing Feed
          </h2>
          <p className="text-sm text-[#5C544D] mt-1 max-w-xl font-sans">
            Ready-to-publish social layouts harmonizing your typography, vector logo, and chromatic hierarchy.
          </p>
        </div>

        {/* Theme mode controls */}
        <div className="flex items-center gap-2">
          <div className="flex items-center bg-[#EFECE1] border border-[#171513] rounded-lg p-1 text-xs font-mono">
            <button
              onClick={() => setThemeMode('brand')}
              className={`px-3 py-1 rounded transition-colors ${
                themeMode === 'brand'
                  ? 'bg-[#171513] text-white font-bold'
                  : 'text-[#5C544D] hover:text-[#171513]'
              }`}
            >
              Palette Mode
            </button>
            <button
              onClick={() => setThemeMode('dark')}
              className={`px-3 py-1 rounded flex items-center gap-1 transition-colors ${
                themeMode === 'dark'
                  ? 'bg-[#171513] text-white font-bold'
                  : 'text-[#5C544D] hover:text-[#171513]'
              }`}
            >
              <Moon className="w-3 h-3" /> Dark Feed
            </button>
            <button
              onClick={() => setThemeMode('light')}
              className={`px-3 py-1 rounded flex items-center gap-1 transition-colors ${
                themeMode === 'light'
                  ? 'bg-[#171513] text-white font-bold'
                  : 'text-[#5C544D] hover:text-[#171513]'
              }`}
            >
              <Sun className="w-3 h-3" /> Pure White
            </button>
          </div>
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
          All Formats ({posts.length})
        </button>
        {posts.map((post) => (
          <button
            key={post.id}
            onClick={() => setActiveTab(post.format)}
            className={`px-3 py-1 text-xs font-mono font-bold rounded-full capitalize whitespace-nowrap transition-all ${
              activeTab === post.format
                ? 'bg-[#E4572E] text-white'
                : 'bg-[#EFECE1] text-[#5C544D] hover:text-[#171513]'
            }`}
          >
            {post.format} ({post.dimensions.split(' ')[0]})
          </button>
        ))}
      </div>

      {/* Social Post Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {filteredPosts.map((post) => {
          const isCopied = copiedId === post.id;
          return (
            <div
              key={post.id}
              className="bg-white border-2 border-[#171513] rounded-2xl overflow-hidden shadow-poster-sm hover:shadow-poster transition-all flex flex-col"
            >
              {/* Header meta */}
              <div className="p-3.5 bg-[#EFECE1] border-b-2 border-[#171513] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center font-display font-extrabold text-xs text-white shadow-sm"
                    style={{ backgroundColor: primaryColor }}
                  >
                    {brandName.slice(0, 1)}
                  </div>
                  <div>
                    <span className="font-mono text-xs font-bold text-[#171513] block leading-none">
                      {post.handle}
                    </span>
                    <span className="text-[10px] text-[#6B6259] font-mono">
                      {post.dimensions}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => handleCopyCaption(post)}
                  className="px-2.5 py-1 bg-white border border-[#171513] rounded text-xs font-mono font-bold text-[#171513] hover:bg-[#171513] hover:text-white transition-colors flex items-center gap-1 shadow-sm"
                  title="Copy caption text and hashtags"
                >
                  {isCopied ? (
                    <>
                      <Check className="w-3 h-3 text-green-500" /> Caption Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" /> Copy Caption
                    </>
                  )}
                </button>
              </div>

              {/* Graphic Mockup Stage */}
              <div
                className="p-6 sm:p-8 flex flex-col justify-between relative transition-colors"
                style={{
                  backgroundColor: cardColors.bg,
                  color: cardColors.text,
                  minHeight: post.format === 'story' ? '460px' : post.format === 'banner' ? '280px' : '360px',
                }}
              >
                {/* Poster corner accent watermark */}
                <div className="absolute top-4 right-4 opacity-15 pointer-events-none">
                  <div
                    className="w-20 h-20"
                    dangerouslySetInnerHTML={{ __html: logo.svgMarkup }}
                  />
                </div>

                {/* Top Badge & Handle */}
                <div className="flex items-center justify-between z-10">
                  <span
                    className="text-[10px] font-mono font-bold tracking-widest px-2.5 py-1 rounded border uppercase shadow-sm"
                    style={{
                      backgroundColor: primaryColor,
                      color: '#FFFFFF',
                      borderColor: '#171513',
                    }}
                  >
                    {post.tagline}
                  </span>

                  <span
                    className="text-xs font-mono tracking-wider font-semibold"
                    style={{ color: cardColors.muted }}
                  >
                    OFFICIAL RELEASE // 2025
                  </span>
                </div>

                {/* Central Dramatic Typographic Message */}
                <div className="my-6 z-10 space-y-3">
                  <h3
                    className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-[1.15]"
                    style={{
                      fontFamily: fontPairing.displayFontFamily,
                      color: cardColors.text,
                    }}
                  >
                    {post.title}
                  </h3>

                  {/* Accent Divider Bar */}
                  <div
                    className="w-16 h-1.5 rounded-full"
                    style={{ backgroundColor: primaryColor }}
                  />

                  <p
                    className="text-sm leading-relaxed max-w-md"
                    style={{
                      fontFamily: fontPairing.bodyFontFamily,
                      color: cardColors.muted,
                    }}
                  >
                    {post.subtitle}
                  </p>
                </div>

                {/* Bottom Call to Action and Studio Stamp */}
                <div className="pt-4 border-t border-current/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3 z-10">
                  <div className="flex items-center gap-2">
                    <span
                      className="text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-1 px-3 py-1.5 rounded border"
                      style={{
                        backgroundColor: '#FFFFFF',
                        color: '#171513',
                        borderColor: '#171513',
                      }}
                    >
                      {post.cta} <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  <span
                    className="text-[11px] font-mono tracking-widest uppercase font-semibold"
                    style={{ color: cardColors.muted }}
                  >
                    {brandName} ATELIER
                  </span>
                </div>
              </div>

              {/* Feed Engagement & Caption Footer */}
              <div className="p-4 bg-white border-t-2 border-[#171513] space-y-2">
                <div className="flex items-center justify-between text-[#171513]">
                  <div className="flex items-center gap-4">
                    <Heart className="w-4 h-4 hover:text-[#E4572E] cursor-pointer transition-colors" />
                    <MessageCircle className="w-4 h-4 hover:text-[#E4572E] cursor-pointer transition-colors" />
                    <Send className="w-4 h-4 hover:text-[#E4572E] cursor-pointer transition-colors" />
                  </div>
                  <Bookmark className="w-4 h-4 hover:text-[#E4572E] cursor-pointer transition-colors" />
                </div>

                <div className="text-xs font-sans text-[#171513]">
                  <span className="font-bold mr-1.5">{post.handle}</span>
                  <span className="text-[#5C544D]">{post.subtitle}</span>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {post.hashtags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] font-mono text-[#E4572E] hover:underline cursor-pointer"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
