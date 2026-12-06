// Palette Press Brand Kit Generation Engine

export interface ColorSwatch {
  name: string;
  hex: string;
  rgb: string;
  role: 'Primary' | 'Accent' | 'Canvas' | 'Ink' | 'Neutral';
  contrastOnLight: 'pass' | 'fail';
  contrastOnDark: 'pass' | 'fail';
}

export interface BrandPalette {
  id: string;
  name: string;
  theme: 'hero' | 'minimal' | 'electric' | 'dark';
  description: string;
  swatches: ColorSwatch[];
}

export interface FontPairing {
  id: string;
  title: string;
  displayFont: string;
  displayFontFamily: string;
  bodyFont: string;
  bodyFontFamily: string;
  accentFont: string;
  accentFontFamily: string;
  rationale: string;
  suggestedTracking: string;
}

export interface LogoDirection {
  id: string;
  style: 'monogram' | 'badge' | 'wordmark' | 'symbol';
  name: string;
  concept: string;
  svgMarkup: string;
}

export interface SocialPost {
  id: string;
  format: 'square' | 'story' | 'carousel' | 'banner';
  dimensions: string;
  title: string;
  subtitle: string;
  cta: string;
  tagline: string;
  handle: string;
  hashtags: string[];
}

export interface BrandKit {
  id: string;
  businessIdea: string;
  brandName: string;
  tagline: string;
  archetype: string;
  industry: string;
  vibe: string;
  mission: string;
  palettes: BrandPalette[];
  activePaletteId: string;
  fontPairing: FontPairing;
  fontPairingOptions: FontPairing[];
  logoDirections: LogoDirection[];
  socialPosts: SocialPost[];
  createdAt: string;
}

// Color conversion helpers
export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const cleanHex = hex.replace('#', '');
  const bigint = parseInt(cleanHex, 16);
  return {
    r: (bigint >> 16) & 255,
    g: (bigint >> 8) & 255,
    b: bigint & 255,
  };
}

export function rgbToString(r: number, g: number, b: number): string {
  return `rgb(${r}, ${g}, ${b})`;
}

// Relative luminance for contrast
export function getLuminance(r: number, g: number, b: number): number {
  const a = [r, g, b].map((v) => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
}

export function getContrastRatio(hex1: string, hex2: string): number {
  const rgb1 = hexToRgb(hex1);
  const rgb2 = hexToRgb(hex2);
  const lum1 = getLuminance(rgb1.r, rgb1.g, rgb1.b);
  const lum2 = getLuminance(rgb2.r, rgb2.g, rgb2.b);
  const brightest = Math.max(lum1, lum2);
  const darkest = Math.min(lum1, lum2);
  return (brightest + 0.05) / (darkest + 0.05);
}

// Helper to make a swatch with contrast tags
// Using 4.5 as WCAG AA contrast threshold for accessibility
function createSwatch(name: string, hex: string, role: ColorSwatch['role']): ColorSwatch {
  const rgb = hexToRgb(hex);
  const contrastWithWhite = getContrastRatio(hex, '#FFFFFF');
  const contrastWithBlack = getContrastRatio(hex, '#111111');

  return {
    name,
    hex,
    rgb: rgbToString(rgb.r, rgb.g, rgb.b),
    role,
    // contrastOnLight: can this color serve as a light background? (needs dark text)
    contrastOnLight: contrastWithBlack >= 4.5 ? 'pass' : 'fail',
    // contrastOnDark: can this color serve as a dark background? (needs light text)
    contrastOnDark: contrastWithWhite >= 4.5 ? 'pass' : 'fail',
  };
}

// RGB <-> HSL helpers for tone variation
export function hexToHsl(hex: string): { h: number; s: number; l: number } {
  const { r, g, b } = hexToRgb(hex);
  const rf = r / 255;
  const gf = g / 255;
  const bf = b / 255;
  const max = Math.max(rf, gf, bf);
  const min = Math.min(rf, gf, bf);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case rf:
        h = (gf - bf) / d + (gf < bf ? 6 : 0);
        break;
      case gf:
        h = (bf - rf) / d + 2;
        break;
      case bf:
        h = (rf - gf) / d + 4;
        break;
    }
    h /= 6;
  }

  return { h: h * 360, s: s * 100, l: l * 100 };
}

export function hslToHex(h: number, s: number, l: number): string {
  h /= 360;
  s /= 100;
  l /= 100;
  let r: number, g: number, b: number;

  if (s === 0) {
    r = g = b = l;
  } else {
    const hue2rgb = (p: number, q: number, t: number) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    };
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1 / 3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1 / 3);
  }

  const toHex = (v: number) => {
    const hv = Math.round(v * 255)
      .toString(16)
      .padStart(2, '0');
    return hv;
  };

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

export function shiftHue(hex: string, degrees: number): string {
  const hsl = hexToHsl(hex);
  let newH = hsl.h + degrees;
  newH = ((newH % 360) + 360) % 360;
  return hslToHex(newH, hsl.s, hsl.l);
}

// Escape HTML entities to prevent XSS when rendering user-derived text into SVG
export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// Deterministic seedable RNG
function seedRandom(seedStr: string) {
  let h = 1779033703 ^ seedStr.length;
  for (let i = 0; i < seedStr.length; i++) {
    h = Math.imul(h ^ seedStr.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return function () {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

// Industry category keywords
const CATEGORY_MAP: Record<string, {
  archetype: string;
  industry: string;
  vibe: string;
  paletteHues: {
    hero: [string, string, string, string, string];
    minimal: [string, string, string, string, string];
    electric: [string, string, string, string, string];
    dark: [string, string, string, string, string];
  };
  sampleNames: string[];
  taglines: string[];
  missions: string[];
}> = {
  coffee: {
    archetype: 'Artisanal & Tactile Craftsman',
    industry: 'Specialty Roastery & Café',
    vibe: 'Warm, roasted warmth, tactile unbleached paper, earthy amber',
    paletteHues: {
      hero: ['#E4572E', '#C2783B', '#F8F4EB', '#251C17', '#EED8BA'],
      minimal: ['#3A2A20', '#8D6E53', '#FAF7F2', '#18120E', '#D9C8B5'],
      electric: ['#FF5500', '#F7B731', '#FFF9E6', '#1F1610', '#E08035'],
      dark: ['#E4572E', '#D4A373', '#1C1510', '#FAF0E6', '#2D221A'],
    },
    sampleNames: ['ROAST & STONE', 'EMBER CRAFT', 'ATELIER BEAN', 'ORIGIN ZERO', 'CREMA PRESS'],
    taglines: ['Slow roasted. Fastidiously brewed.', 'Honest beans from origin to cup.', 'The ritual of mornings reimagined.'],
    missions: ['To elevate everyday morning rituals into mindful sensory pauses through ethically sourced, precision-roasted specialty coffee.'],
  },
  tech: {
    archetype: 'Avant-Garde Innovator & Precision Architect',
    industry: 'Deep Tech & AI Infrastructure',
    vibe: 'High-contrast monochrome, electric cobalt, laser precision, cyber-editorial',
    paletteHues: {
      hero: ['#2F54EB', '#00D2D3', '#F4F7FC', '#0D1326', '#879BF0'],
      minimal: ['#172033', '#4F6182', '#F8FAFD', '#090D18', '#CBD5E8'],
      electric: ['#4F46E5', '#10B981', '#F0FDF4', '#061324', '#F43F5E'],
      dark: ['#6366F1', '#38BDF8', '#0A0F1D', '#F8FAFC', '#1E293B'],
    },
    sampleNames: ['SYNAPSE DYNAMICS', 'NUCLEUS AI', 'VECTOR LABS', 'SPECTRA CLOUD', 'KINETIC LOGIC'],
    taglines: ['Autonomous intelligence at planetary scale.', 'The modern bedrock for distributed systems.', 'Engineered for zero-latency ambition.'],
    missions: ['Empowering builders to push human computing beyond current computational barriers through elegant, low-latency neural architectures.'],
  },
  wellness: {
    archetype: 'Sanctuary Sage & Restorative Purist',
    industry: 'Holistic Wellness & Ritual Studio',
    vibe: 'Sage botanical, warm travertine stone, restorative calm, soft dawn glow',
    paletteHues: {
      hero: ['#2D5A43', '#D4A373', '#F9F7F2', '#192820', '#95B8A2'],
      minimal: ['#384E42', '#869D90', '#F6F8F5', '#16221B', '#D0DCD5'],
      electric: ['#107050', '#E76F51', '#FBF8F3', '#112219', '#E9C46A'],
      dark: ['#4E876A', '#E9C46A', '#121C16', '#F3F7F4', '#1E3026'],
    },
    sampleNames: ['SANCTUM ORA', 'PRANA LAB', 'AURA BOTANICS', 'VERDANT MIND', 'SOLSTICE WELLNESS'],
    taglines: ['Ancient botanical wisdom for contemporary rest.', 'Restore your biological rhythm.', 'The sanctuary within your daily habit.'],
    missions: ['Reconnecting urban bodies to natural circadian stillness through clean botanical formulations and grounding restorative experiences.'],
  },
  fashion: {
    archetype: 'Sovereign Stylist & Provocateur',
    industry: 'Contemporary Luxury & Circular Apparel',
    vibe: 'Brutalist vermilion, stark noir, raw cotton ivory, sculpted minimalism',
    paletteHues: {
      hero: ['#E63946', '#1D3557', '#FDFBF7', '#111111', '#E8DED1'],
      minimal: ['#212529', '#6C757D', '#F8F9FA', '#0A0A0A', '#DEE2E6'],
      electric: ['#FF0055', '#7928CA', '#FFF5F8', '#120516', '#FFB800'],
      dark: ['#FF3366', '#00F2FE', '#0E0E12', '#FFFFFF', '#23232C'],
    },
    sampleNames: ['ATELIER NOUVEAU', 'MONOCHROME ARCHIVE', 'VOGUE RAW', 'KINETIC SILK', 'STUDIO SEAM'],
    taglines: ['Form follows rebellion.', 'Heirloom silhouettes made from circular textiles.', 'Understated luxury for the unapologetic.'],
    missions: ['Redefining timeless silhouette through closed-loop zero-waste textile engineering and architectural tailoring.'],
  },
  food: {
    archetype: 'Sensory Epicurean & Gathering Host',
    industry: 'Modern Culinary Arts & Natural Wine',
    vibe: 'Sun-drenched terracotta, olive grove green, warm sourdough crust, joyous table',
    paletteHues: {
      hero: ['#E76F51', '#2A9D8F', '#FDF8F0', '#261C14', '#F4A261'],
      minimal: ['#4A3728', '#A27B5C', '#FAF6F0', '#1F1610', '#DECBB7'],
      electric: ['#FF4D00', '#2EC4B6', '#FFFDF9', '#1C1005', '#FF9F1C'],
      dark: ['#F4A261', '#2A9D8F', '#18120C', '#FFF8F0', '#2D2015'],
    },
    sampleNames: ['FLAVOR & FLAME', 'HARVEST COMMON', 'PROVISIONS NO. 4', 'TERROIR KITCHEN', 'WHEAT & EMBER'],
    taglines: ['Honest ingredients, live wood fires, wild yeast.', 'Culinary craft born from volcanic soil.', 'Gather around the open flame.'],
    missions: ['Championing biodynamic regenerative growers through open-fire heritage cooking and communal seasonal feasts.'],
  },
  agency: {
    archetype: 'Cultural Vanguard & Creative Catalyst',
    industry: 'Brand Strategy & Design Studio',
    vibe: 'Editorial bold poster, Swiss grid precision, burnt cadmium orange, stark black',
    paletteHues: {
      hero: ['#E4572E', '#202020', '#F7F4EE', '#141414', '#F4A261'],
      minimal: ['#2B2B2B', '#7A7A7A', '#FAFAFA', '#0F0F0F', '#E0E0E0'],
      electric: ['#FF5500', '#0047FF', '#FFFBF5', '#0A0A0E', '#FAFF00'],
      dark: ['#FF6B35', '#4CC9F0', '#121216', '#F5F5F7', '#22222A'],
    },
    sampleNames: ['FOUNDRY 9', 'POSTER & GRID', 'HAUS KRAFT', 'PROVOCATION CO.', 'STUDIO KERN'],
    taglines: ['Brands that refuse to whisper.', 'Ideas cast in metal and light.', 'Strategic clarity meets cultural gravity.'],
    missions: ['Engineering defining visual identities and cultural positions for founders bold enough to challenge incumbent paradigms.'],
  },
};

// Generic fallback archetype
const DEFAULT_CATEGORY = CATEGORY_MAP.agency;

export function analyzeBusinessIdea(idea: string): {
  categoryKey: string;
  brandName: string;
  tagline: string;
  archetype: string;
  industry: string;
  vibe: string;
  mission: string;
} {
  const lower = idea.toLowerCase();

  let categoryKey = 'agency';
  if (lower.includes('coffee') || lower.includes('roast') || lower.includes('cafe') || lower.includes('espresso') || lower.includes('bean') || lower.includes('tea')) {
    categoryKey = 'coffee';
  } else if (lower.includes('tech') || lower.includes('ai') || lower.includes('software') || lower.includes('platform') || lower.includes('data') || lower.includes('saas') || lower.includes('crypto') || lower.includes('security')) {
    categoryKey = 'tech';
  } else if (lower.includes('wellness') || lower.includes('spa') || lower.includes('skin') || lower.includes('mindful') || lower.includes('sauna') || lower.includes('yoga') || lower.includes('meditation') || lower.includes('organic')) {
    categoryKey = 'wellness';
  } else if (lower.includes('fashion') || lower.includes('denim') || lower.includes('apparel') || lower.includes('wear') || lower.includes('clothing') || lower.includes('streetwear') || lower.includes('luxury') || lower.includes('jewelry')) {
    categoryKey = 'fashion';
  } else if (lower.includes('food') || lower.includes('bakery') || lower.includes('restaurant') || lower.includes('wine') || lower.includes('dining') || lower.includes('kitchen') || lower.includes('snack') || lower.includes('drink')) {
    categoryKey = 'food';
  }

  const category = CATEGORY_MAP[categoryKey] || DEFAULT_CATEGORY;
  const rng = seedRandom(idea);

  // Pick or extract brand name
  let brandName = '';
  // Check if idea starts with "X is a" or user typed a specific name
  const quotesMatch = idea.match(/["']([^"']+)["']/);
  if (quotesMatch && quotesMatch[1].length < 24) {
    brandName = quotesMatch[1].toUpperCase();
  } else {
    const idx = Math.floor(rng() * category.sampleNames.length);
    brandName = category.sampleNames[idx];
  }

  const taglineIdx = Math.floor(rng() * category.taglines.length);
  const missionIdx = Math.floor(rng() * category.missions.length);

  return {
    categoryKey,
    brandName,
    tagline: category.taglines[taglineIdx],
    archetype: category.archetype,
    industry: category.industry,
    vibe: category.vibe,
    mission: category.missions[missionIdx],
  };
}

// Generate 4 rich color palettes with seed-driven tone variation
export function generatePalettes(categoryKey: string, seed: string): BrandPalette[] {
  const cat = CATEGORY_MAP[categoryKey] || DEFAULT_CATEGORY;
  const rng = seedRandom(seed);

  // Seed-driven hue shift per palette theme (-12 to +12 degrees)
  const shiftFor = (theme: string) => {
    const shifts: Record<string, number> = {
      hero: (rng() - 0.5) * 24,
      minimal: (rng() - 0.5) * 24,
      electric: (rng() - 0.5) * 24,
      dark: (rng() - 0.5) * 24,
    };
    return shifts[theme] || 0;
  };

  const buildSwatches = (hues: string[], theme: string): ColorSwatch[] => {
    const shift = shiftFor(theme);
    return [
      createSwatch('Signal Brand', shiftHue(hues[0], shift), 'Primary'),
      createSwatch('Secondary Accent', shiftHue(hues[1], shift * 0.6), 'Accent'),
      createSwatch('Paper Canvas', shiftHue(hues[2], shift * 0.3), 'Canvas'),
      createSwatch('Deep Ink', shiftHue(hues[3], shift * 0.8), 'Ink'),
      createSwatch('Warm Tint', shiftHue(hues[4], shift * 0.4), 'Neutral'),
    ];
  };

  return [
    {
      id: 'hero',
      name: 'Hero Identity',
      theme: 'hero',
      description: 'Primary studio poster palette with high-contrast signal colors and tactile background canvas.',
      swatches: buildSwatches(cat.paletteHues.hero, 'hero'),
    },
    {
      id: 'minimal',
      name: 'Editorial Minimalist',
      theme: 'minimal',
      description: 'Quiet, understated shades calibrated for stationary, letterpress packaging, and editorial publications.',
      swatches: buildSwatches(cat.paletteHues.minimal, 'minimal'),
    },
    {
      id: 'electric',
      name: 'High-Impact Electric',
      theme: 'electric',
      description: 'Vibrant pop tones engineered for social feeds, digital ads, neon stickers, and product drops.',
      swatches: buildSwatches(cat.paletteHues.electric, 'electric'),
    },
    {
      id: 'dark',
      name: 'Velvet Nocturne (Dark Mode)',
      theme: 'dark',
      description: 'Deep obsidian backdrop with luminous chromatic marks for nocturnal digital apps and luxury packaging.',
      swatches: buildSwatches(cat.paletteHues.dark, 'dark'),
    },
  ];
}

// Typography pairs
export function getFontPairings(categoryKey: string): FontPairing[] {
  return [
    {
      id: 'syne-jakarta',
      title: 'Avant-Garde Studio Poster',
      displayFont: 'Syne',
      displayFontFamily: "'Syne', sans-serif",
      bodyFont: 'Plus Jakarta Sans',
      bodyFontFamily: "'Plus Jakarta Sans', sans-serif",
      accentFont: 'Space Mono',
      accentFontFamily: "'Space Mono', monospace",
      rationale: 'Syne delivers heavy, unapologetic poster character with wide geometric letterforms, while Plus Jakarta Sans maintains crystalline legibility at small body sizes.',
      suggestedTracking: '-0.03em display / 0em body',
    },
    {
      id: 'fraunces-grotesk',
      title: 'Warm Editorial & Heritage',
      displayFont: 'Fraunces',
      displayFontFamily: "'Fraunces', serif",
      bodyFont: 'Space Grotesk',
      bodyFontFamily: "'Space Grotesk', sans-serif",
      accentFont: 'Space Mono',
      accentFontFamily: "'Space Mono', monospace",
      rationale: 'Fraunces brings 20th-century optical warmth and sculpted soft serifs, balanced dynamically by the brutalist, raw mechanical cadence of Space Grotesk.',
      suggestedTracking: '-0.02em display / +0.01em body',
    },
    {
      id: 'dmserif-inter',
      title: 'High-Society Literary',
      displayFont: 'DM Serif Display',
      displayFontFamily: "'DM Serif Display', serif",
      bodyFont: 'Plus Jakarta Sans',
      bodyFontFamily: "'Plus Jakarta Sans', sans-serif",
      accentFont: 'Space Mono',
      accentFontFamily: "'Space Mono', monospace",
      rationale: 'DM Serif creates effortless gravitas and high-fashion luxury authority, paired with clean geometric neutral sans for modern digital interfaces.',
      suggestedTracking: '0em display / -0.01em body',
    },
  ];
}

// Generate 4 distinct SVG logo directions
export function generateLogoDirections(brandName: string, primaryColor: string, inkColor: string, canvasColor: string): LogoDirection[] {
  const initials = brandName
    .split(/[\s&_-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('') || brandName.slice(0, 2).toUpperCase();

  const cleanName = brandName.trim();

  // 1. Monogram: Architectural intertwined geometric letterforms
  const monogramSvg = `
<svg viewBox="0 0 400 400" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <rect width="400" height="400" fill="${canvasColor}" rx="24"/>
  <circle cx="200" cy="200" r="150" fill="none" stroke="${inkColor}" stroke-width="4" stroke-dasharray="4 8"/>
  <rect x="90" y="90" width="220" height="220" fill="none" stroke="${primaryColor}" stroke-width="12" rx="36"/>
  <circle cx="200" cy="140" r="32" fill="${primaryColor}"/>
  <text x="200" y="245" font-family="'Syne', sans-serif" font-weight="800" font-size="96" fill="${inkColor}" text-anchor="middle" dominant-baseline="middle" letter-spacing="-4">${escapeHtml(initials)}</text>
  <line x1="120" y1="280" x2="280" y2="280" stroke="${primaryColor}" stroke-width="6"/>
  <text x="200" y="305" font-family="'Space Mono', monospace" font-size="12" fill="${inkColor}" text-anchor="middle" letter-spacing="4">FOUNDRY SPEC NO. 01</text>
</svg>
`.trim();

  // 2. Editorial Seal / Heritage Badge
  const sealSvg = `
<svg viewBox="0 0 400 400" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <rect width="400" height="400" fill="${canvasColor}" rx="24"/>
  <circle cx="200" cy="200" r="160" fill="none" stroke="${primaryColor}" stroke-width="8"/>
  <circle cx="200" cy="200" r="148" fill="none" stroke="${inkColor}" stroke-width="2"/>
  <circle cx="200" cy="200" r="110" fill="${primaryColor}" fill-opacity="0.12"/>
  <!-- Decorative star/burst -->
  <path d="M200 120 L206 142 L228 142 L210 156 L216 178 L200 164 L184 178 L190 156 L172 142 L194 142 Z" fill="${primaryColor}"/>
  <!-- Curved text approximation with styled elements -->
  <text x="200" y="95" font-family="'Space Mono', monospace" font-weight="700" font-size="14" fill="${inkColor}" text-anchor="middle" letter-spacing="6">★ ESTABLISHED ★</text>
  <text x="200" y="225" font-family="'Fraunces', serif" font-weight="900" font-size="34" fill="${inkColor}" text-anchor="middle" letter-spacing="-1">${escapeHtml(cleanName.slice(0, 14))}</text>
  <text x="200" y="258" font-family="'Space Mono', monospace" font-size="11" fill="${primaryColor}" text-anchor="middle" letter-spacing="4">AUTHENTIC ARCHIVE</text>
  <circle cx="200" cy="285" r="4" fill="${inkColor}"/>
  <text x="200" y="325" font-family="'Space Mono', monospace" font-size="12" fill="${inkColor}" text-anchor="middle" letter-spacing="5">MMXXV • STUDIO</text>
</svg>
`.trim();

  // 3. Typographic Wordmark with Custom Glyph & Horizontal Baseline
  const wordmarkSvg = `
<svg viewBox="0 0 400 400" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <rect width="400" height="400" fill="${canvasColor}" rx="24"/>
  <!-- Minimal geometric anchor dot -->
  <circle cx="95" cy="155" r="14" fill="${primaryColor}"/>
  <rect x="80" y="180" width="240" height="6" fill="${primaryColor}"/>
  <text x="95" y="155" font-family="'Syne', sans-serif" font-weight="800" font-size="44" fill="${inkColor}" text-anchor="start" dominant-baseline="middle" letter-spacing="-2">${escapeHtml(cleanName.slice(0, 10))}</text>
  <text x="95" y="220" font-family="'Plus Jakarta Sans', sans-serif" font-weight="600" font-size="14" fill="${inkColor}" text-anchor="start" letter-spacing="6">EDITION STANDARD</text>
  <text x="95" y="245" font-family="'Space Mono', monospace" font-size="10" fill="${primaryColor}" text-anchor="start" letter-spacing="2">REG. TRADEMARK // V.04</text>
  <!-- Architectural grid lines -->
  <line x1="80" y1="270" x2="320" y2="270" stroke="${inkColor}" stroke-width="1" stroke-opacity="0.3"/>
  <rect x="300" y="142" width="20" height="20" fill="none" stroke="${inkColor}" stroke-width="2"/>
</svg>
`.trim();

  // 4. Abstract Minimal Glyph / Symbol (Architectural & Dynamic)
  const symbolSvg = `
<svg viewBox="0 0 400 400" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <rect width="400" height="400" fill="${canvasColor}" rx="24"/>
  <!-- Dynamic modern abstract glyph -->
  <g transform="translate(100, 80)">
    <path d="M0 100 C0 44.77 44.77 0 100 0 L100 100 Z" fill="${primaryColor}"/>
    <circle cx="100" cy="100" r="100" fill="none" stroke="${inkColor}" stroke-width="8"/>
    <path d="M100 100 L200 100 C200 155.23 155.23 200 100 200 Z" fill="${primaryColor}"/>
    <circle cx="100" cy="100" r="28" fill="${canvasColor}" stroke="${inkColor}" stroke-width="6"/>
  </g>
  <text x="200" y="325" font-family="'Syne', sans-serif" font-weight="800" font-size="22" fill="${inkColor}" text-anchor="middle" letter-spacing="4">${escapeHtml(cleanName)}</text>
  <text x="200" y="350" font-family="'Space Mono', monospace" font-size="10" fill="${primaryColor}" text-anchor="middle" letter-spacing="3">SYMBOLIC EMBLEM // MARK 04</text>
</svg>
`.trim();

  return [
    {
      id: 'logo-monogram',
      style: 'monogram',
      name: 'Architectural Monogram',
      concept: 'Interlocking geometric initial glyph anchored inside a precision letterpress chamber. Ideal for app icons, avatars, and hardware stamping.',
      svgMarkup: monogramSvg,
    },
    {
      id: 'logo-seal',
      style: 'badge',
      name: 'Heritage Studio Seal',
      concept: 'Circular vintage print-press seal with micro-typography, circular perimeter rule, and archival establishment marks. Built for packaging, wax seals, and stickers.',
      svgMarkup: sealSvg,
    },
    {
      id: 'logo-wordmark',
      style: 'wordmark',
      name: 'Grid-Aligned Wordmark',
      concept: 'High-contrast heavy poster display wordmark grounded by an editorial baseline bar and Swiss studio registration specs. Engineered for website headers and signage.',
      svgMarkup: wordmarkSvg,
    },
    {
      id: 'logo-symbol',
      style: 'symbol',
      name: 'Modern Abstract Totem',
      concept: 'Dynamic quadrant glyph balancing solid ink geometry with negative space curves. Striking at both 16px favicon scale and giant billboard proportions.',
      svgMarkup: symbolSvg,
    },
  ];
}

// Generate 4 sample social posts with tailored editorial copy
export function generateSocialPosts(brandName: string, tagline: string, mission: string): SocialPost[] {
  return [
    {
      id: 'post-square',
      format: 'square',
      dimensions: '1080 × 1080 (1:1 Feed)',
      title: 'THE MANIFESTO',
      subtitle: `${tagline} We believe design should leave an indelible mark rather than fading into corporate background noise.`,
      cta: 'LINK IN BIO / EXPLORE ARCHIVE',
      tagline: brandName,
      handle: `@${brandName.toLowerCase().replace(/[^a-z0-9]/g, '')}`,
      hashtags: ['#brandidentity', '#editorialdesign', '#designstudio', '#typography'],
    },
    {
      id: 'post-story',
      format: 'story',
      dimensions: '1080 × 1920 (9:16 Story)',
      title: 'DROP 01 // LIVE',
      subtitle: `${mission.slice(0, 110)}... Available in numbered physical quantities.`,
      cta: 'SWIPE UP TO SECURE ACCESS',
      tagline: 'EDITION NO. 01',
      handle: `@${brandName.toLowerCase().replace(/[^a-z0-9]/g, '')}`,
      hashtags: ['#limitededition', '#newrelease', '#curated'],
    },
    {
      id: 'post-carousel',
      format: 'carousel',
      dimensions: '1080 × 1350 (4:5 Insight)',
      title: 'RULE 04: QUALITY CANNOT BE RUSHED',
      subtitle: `Why ${brandName} chooses slow manufacturing over frictionless disposability. Three principles for uncompromising standards.`,
      cta: 'SAVE THIS POST FOR LATER',
      tagline: 'SLIDE 01 OF 05',
      handle: `@${brandName.toLowerCase().replace(/[^a-z0-9]/g, '')}`,
      hashtags: ['#thoughtleadership', '#brandstrategy', '#slowcraft'],
    },
    {
      id: 'post-banner',
      format: 'banner',
      dimensions: '1200 × 630 (Social Banner)',
      title: brandName,
      subtitle: tagline,
      cta: 'EXPLORE THE BRAND ATELIER',
      tagline: 'OFFICIAL PLATFORM',
      handle: `@${brandName.toLowerCase().replace(/[^a-z0-9]/g, '')}`,
      hashtags: ['#official', '#launch'],
    },
  ];
}

// Full Brand Kit Generator
export function generateBrandKit(idea: string, customName?: string): BrandKit {
  const analysis = analyzeBusinessIdea(idea);
  const finalBrandName = customName && customName.trim() ? customName.trim().toUpperCase() : analysis.brandName;

  const palettes = generatePalettes(analysis.categoryKey, idea);
  const activePalette = palettes[0];
  const fontPairings = getFontPairings(analysis.categoryKey);

  const primaryColor = activePalette.swatches.find((s) => s.role === 'Primary')?.hex || '#E4572E';
  const inkColor = activePalette.swatches.find((s) => s.role === 'Ink')?.hex || '#141414';
  const canvasColor = activePalette.swatches.find((s) => s.role === 'Canvas')?.hex || '#F8F4EB';

  const logoDirections = generateLogoDirections(finalBrandName, primaryColor, inkColor, canvasColor);
  const socialPosts = generateSocialPosts(finalBrandName, analysis.tagline, analysis.mission);

  return {
    id: `kit-${Date.now()}`,
    businessIdea: idea,
    brandName: finalBrandName,
    tagline: analysis.tagline,
    archetype: analysis.archetype,
    industry: analysis.industry,
    vibe: analysis.vibe,
    mission: analysis.mission,
    palettes,
    activePaletteId: 'hero',
    fontPairing: fontPairings[0],
    fontPairingOptions: fontPairings,
    logoDirections,
    socialPosts,
    createdAt: new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }),
  };
}

// Sample preset ideas for instant inspiration
export const PRESET_IDEAS = [
  {
    title: 'Kinfolk Sourdough Bakery',
    idea: 'A sourdough micro-bakery and natural wine bar in Tokyo using wild yeast and heritage grains.',
    category: 'food',
  },
  {
    title: 'Autonomous AI Security',
    idea: 'Zero-latency AI agent platform that monitors autonomous cyber attacks for fintech banks.',
    category: 'tech',
  },
  {
    title: 'Nordic Sauna Sanctuary',
    idea: 'A floating cedarwood sauna and cold plunge retreat nestled in the fjords for bio-hacking recovery.',
    category: 'wellness',
  },
  {
    title: 'Circular Raw Denim',
    idea: 'An architectural upcycled raw Japanese denim studio with zero-waste lifetime repairs.',
    category: 'fashion',
  },
  {
    title: 'Volcanic Single-Origin Roastery',
    idea: 'Direct-trade specialty espresso roaster sourcing micro-lots from active volcanic soil in Guatemala.',
    category: 'coffee',
  },
  {
    title: 'Avant-Garde Design Foundry',
    idea: 'A provocative brand strategy studio creating high-gravity graphic identities for cultural institutions.',
    category: 'agency',
  },
];
