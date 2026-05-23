import { Artwork, FrameMaterial, MatteColor, LightingPreset, FramePreset } from './types';

export const CURATED_ARTWORKS: Artwork[] = [
  {
    id: 'art-monolith',
    title: 'Monolith Resonance I',
    artist: 'Elena Rostova',
    year: '2024',
    url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200',
    category: 'Architectural',
    location: 'Milan / Italy'
  },
  {
    id: 'art-gold-fluid',
    title: 'Gilded Viscosity & Gravity',
    artist: 'Marcus Vance',
    year: '2025',
    url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200',
    category: 'Abstract',
    location: 'Studio Tokyo'
  },
  {
    id: 'art-concrete-curves',
    title: 'Curvatures of Daylight',
    artist: 'Zaha K. Studio',
    year: '2023',
    url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1200',
    category: 'Architectural',
    location: 'Brutalist Pavillon'
  },
  {
    id: 'art-ebony-tapestry',
    title: 'Chiaroscuro Nocturne',
    artist: 'Sarah Al-Mansoori',
    year: '2025',
    url: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&q=80&w=1200',
    category: 'Abstract',
    location: 'Reykjavík Art Center'
  },
  {
    id: 'art-skystep',
    title: 'Anatomy of Steel and Air',
    artist: 'Kester Lim',
    year: '2024',
    url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200',
    category: 'Minimalist',
    location: 'Marina Bay / Singapore'
  },
  {
    id: 'art-sculpted-shadow',
    title: 'The Unspoken Dialogue',
    artist: 'Christophe Dupin',
    year: '2026',
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=1200',
    category: 'Portrait',
    location: 'Arles / France'
  }
];

export const FRAME_MATERIALS: FrameMaterial[] = [
  {
    id: 'mat-gilded-gold',
    name: 'Gilded Gold',
    color: '#D4AF37',
    borderColorClass: 'border-[#cfac62]',
    innerBorderClass: 'border-[#edd49e]/30',
    textureLabel: '3D Gold Leaf Foil Texture',
    reflectivity: 0.85,
    contrast: 0.9,
    accentColor: 'text-[#edd49e]',
    costMultipliers: 2.5
  },
  {
    id: 'mat-obsidian-onyx',
    name: 'Obsidian Noir',
    color: '#0A0A0C',
    borderColorClass: 'border-[#1E1E22]',
    innerBorderClass: 'border-neutral-800/60',
    textureLabel: 'High-Gloss Liquid Finish',
    reflectivity: 0.95,
    contrast: 0.95,
    accentColor: 'text-neutral-400',
    costMultipliers: 1.8
  },
  {
    id: 'mat-champagne-satin',
    name: 'Champagne Satin',
    color: '#E3D7C5',
    borderColorClass: 'border-[#d0c6b5]',
    innerBorderClass: 'border-white/40',
    textureLabel: 'Brushed Muted Alloy',
    reflectivity: 0.5,
    contrast: 0.7,
    accentColor: 'text-[#d0c6b5]',
    costMultipliers: 1.5
  },
  {
    id: 'mat-brushed-bronze',
    name: 'Industrial Bronze',
    color: '#6F4E37',
    borderColorClass: 'border-[#8f6d4d]',
    innerBorderClass: 'border-amber-950/20',
    textureLabel: 'Acid-Etched Copper Cast',
    reflectivity: 0.45,
    contrast: 0.8,
    accentColor: 'text-amber-700',
    costMultipliers: 1.4
  },
  {
    id: 'mat-palladium',
    name: 'Palladium Haze',
    color: '#A0A0A5',
    borderColorClass: 'border-[#B4B4B9]',
    innerBorderClass: 'border-neutral-100/30',
    textureLabel: 'Sandblasted Platinum Alloy',
    reflectivity: 0.75,
    contrast: 0.75,
    accentColor: 'text-neutral-300',
    costMultipliers: 2.2
  }
];

export const MATTE_COLORS: MatteColor[] = [
  {
    id: 'mat-charcoal',
    name: 'Soot charcoal',
    hex: '#16161a',
    className: 'bg-neutral-900 border-neutral-950'
  },
  {
    id: 'mat-crema',
    name: 'Linen Alabaster',
    hex: '#f5f4ef',
    className: 'bg-[#faf9f5] border-[#eae9e4]'
  },
  {
    id: 'mat-slate',
    name: 'Nordic Basalt',
    hex: '#2e3136',
    className: 'bg-slate-850 border-slate-900'
  },
  {
    id: 'mat-bordeaux',
    name: 'Imperial Bordeaux',
    hex: '#3b0d11',
    className: 'bg-[#3b0d11] border-[#29090b]'
  }
];

export const LIGHTING_PRESETS: LightingPreset[] = [
  {
    id: 'light-spotlight',
    name: 'Golden Spotlight',
    glowColor: 'rgba(212, 175, 55, 0.12)',
    intensity: 0.8,
    angle: 'radial-gradient(circle at 50% 10%, rgba(212, 175, 55, 0.22) 0%, rgba(0,0,0,0) 70%)',
    description: 'A classic, warm overhead direct illumination.'
  },
  {
    id: 'light-director',
    name: 'Cinematic Shaft',
    glowColor: 'rgba(120, 160, 210, 0.1)',
    intensity: 0.9,
    angle: 'linear-gradient(135deg, rgba(255,255,255,0.18) 0%, rgba(0,0,0,0) 60%)',
    description: 'High-contrast directional side lighting mimicking a film set.'
  },
  {
    id: 'light-museum-soft',
    name: 'Museum Ambient Glow',
    glowColor: 'rgba(255, 255, 255, 0.05)',
    intensity: 0.4,
    angle: 'linear-gradient(to top, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)',
    description: 'Perfect, soft white indirect illumination.'
  },
  {
    id: 'light-eclipse',
    name: 'Soot Black Eclipse',
    glowColor: 'rgba(10, 10, 10, 0)',
    intensity: 0,
    angle: 'radial-gradient(circle at 50% 50%, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.95) 100%)',
    description: 'Total light absorption with high relief drop shadows.'
  }
];

export const NOIR_FRAME_PRESETS: FramePreset[] = [
  {
    id: 'preset-obsidian-director',
    name: 'Obsidian Director',
    description: 'A premium low-key look. Pure Obsidian Gloss matched with velvet-black charcoal matte and an architectural composition.',
    materialId: 'mat-obsidian-onyx',
    matteColorId: 'mat-charcoal',
    width: 28,
    bevelDepth: 'bevel-2',
    matteSize: 42,
    lightingId: 'light-director',
    shadowDepth: 55,
    backlightIntensity: 0.4,
    filmGrainIntensity: 0.35,
    frameAspectRatio: '4:3',
    artworkId: 'art-monolith'
  },
  {
    id: 'preset-gilded-museum',
    name: 'The Gilded Museum',
    description: 'Classic masterpiece staging. Solid golden leaf trim pairing, wide alabaster linen padding, high spotlight contrast casting.',
    materialId: 'mat-gilded-gold',
    matteColorId: 'mat-crema',
    width: 38,
    bevelDepth: 'bevel-triple',
    matteSize: 64,
    lightingId: 'light-spotlight',
    shadowDepth: 75,
    backlightIntensity: 0.65,
    filmGrainIntensity: 0.15,
    frameAspectRatio: '1:1',
    artworkId: 'art-gold-fluid'
  },
  {
    id: 'preset-minimal-palladium',
    name: 'Palladium Horizon',
    description: 'Futuristic ultra-precision. Brushed palladium steel boundaries, thick basalt grey matte, and dark abstract gravity currents.',
    materialId: 'mat-palladium',
    matteColorId: 'mat-slate',
    width: 16,
    bevelDepth: 'flat',
    matteSize: 32,
    lightingId: 'light-museum-soft',
    shadowDepth: 35,
    backlightIntensity: 0.25,
    filmGrainIntensity: 0.2,
    frameAspectRatio: '16:9',
    artworkId: 'art-skystep'
  },
  {
    id: 'preset-imperial-wine',
    name: 'Imperial Reserve',
    description: 'High luxury contrast. Golden Leaf exterior matched with royal burgundy bordeaux matte and intimate high-contrast cinematic portrait.',
    materialId: 'mat-gilded-gold',
    matteColorId: 'mat-bordeaux',
    width: 32,
    bevelDepth: 'bevel-triple',
    matteSize: 52,
    lightingId: 'light-director',
    shadowDepth: 85,
    backlightIntensity: 0.5,
    filmGrainIntensity: 0.45,
    frameAspectRatio: '3:4',
    artworkId: 'art-sculpted-shadow'
  }
];
