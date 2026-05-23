export interface Artwork {
  id: string;
  title: string;
  artist: string;
  year: string;
  url: string;
  category: 'Architectural' | 'Abstract' | 'Minimalist' | 'Portrait';
  location?: string;
}

export interface FrameMaterial {
  id: string;
  name: string;
  color: string;
  borderColorClass: string;
  innerBorderClass: string;
  textureLabel: string;
  reflectivity: number; // 0 to 1
  contrast: number; // 0 to 1
  accentColor: string;
  costMultipliers: number;
}

export interface MatteColor {
  id: string;
  name: string;
  hex: string;
  className: string;
}

export interface LightingPreset {
  id: string;
  name: string;
  glowColor: string;
  intensity: number; // 0 to 1
  angle: string; // CSS angle or shadow class
  description: string;
}

export interface FrameConfig {
  selectedArtwork: Artwork;
  customUploadedUrl: string | null;
  material: FrameMaterial;
  width: number; // in pixels (e.g. 12 to 56)
  bevelDepth: 'flat' | 'bevel-1' | 'bevel-2' | 'bevel-triple';
  matteSize: number; // in px
  matteColor: MatteColor;
  lighting: LightingPreset;
  shadowDepth: number; // 0 to 100 (creates 3D elevation from wall)
  backlightIntensity: number; // 0 to 1
  filmGrainIntensity: number; // 0 to 1
  glareReduction: number; // 0 to 1
  frameAspectRatio: '1:1' | '4:3' | '16:9' | '3:4';
  glareVisible: boolean;
  matteVisible: boolean;
}

export interface FramePreset {
  id: string;
  name: string;
  description: string;
  materialId: string;
  matteColorId: string;
  width: number;
  bevelDepth: 'flat' | 'bevel-1' | 'bevel-2' | 'bevel-triple';
  matteSize: number;
  lightingId: string;
  shadowDepth: number;
  backlightIntensity: number;
  filmGrainIntensity: number;
  frameAspectRatio: '1:1' | '4:3' | '16:9' | '3:4';
  artworkId: string;
}
