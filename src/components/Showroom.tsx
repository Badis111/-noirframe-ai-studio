import { useState, useRef, useEffect, DragEvent, ChangeEvent, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Upload, 
  Sliders, 
  Layers, 
  Eye, 
  EyeOff, 
  RefreshCw, 
  Info, 
  Cpu, 
  Compass, 
  Check, 
  ChevronRight, 
  BookOpen,
  Maximize2
} from 'lucide-react';
import { Artwork, FrameMaterial, MatteColor, LightingPreset, FrameConfig } from '../types';
import { CURATED_ARTWORKS, FRAME_MATERIALS, MATTE_COLORS, LIGHTING_PRESETS, NOIR_FRAME_PRESETS } from '../data';
import { generateStandaloneHtml } from '../utils/exportHtml';

// Logo path generated from user prompt
const NOIR_LOGO_PATH = '/src/assets/images/noir_frame_logo_1779572640006.png';

export default function Showroom() {
  // Config Initial state
  const [config, setConfig] = useState<FrameConfig>({
    selectedArtwork: CURATED_ARTWORKS[0],
    customUploadedUrl: null,
    material: FRAME_MATERIALS[0],
    width: 28,
    bevelDepth: 'bevel-2',
    matteSize: 40,
    matteColor: MATTE_COLORS[0],
    lighting: LIGHTING_PRESETS[0],
    shadowDepth: 55,
    backlightIntensity: 0.4,
    filmGrainIntensity: 0.3,
    glareReduction: 0.4,
    frameAspectRatio: '4:3',
    glareVisible: true,
    matteVisible: true
  });

  // Interactive mouse reflection variables
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);
  const [activeTab, setActiveTab] = useState<'presets' | 'artwork' | 'frame' | 'lighting'>('presets');
  const [activePresetId, setActivePresetId] = useState<string>('preset-obsidian-director');
  const [customArtName, setCustomArtName] = useState<string>('Custom Upload');
  const [selectedFilter, setSelectedFilter] = useState<string>('none');
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [showCertificate, setShowCertificate] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  // Apply a preset configuration
  const handleApplyPreset = (presetId: string) => {
    const preset = NOIR_FRAME_PRESETS.find(p => p.id === presetId);
    if (!preset) return;

    const matchedArtwork = CURATED_ARTWORKS.find(a => a.id === preset.artworkId) || CURATED_ARTWORKS[0];
    const matchedMat = FRAME_MATERIALS.find(m => m.id === preset.materialId) || FRAME_MATERIALS[0];
    const matchedMatteColor = MATTE_COLORS.find(c => c.id === preset.matteColorId) || MATTE_COLORS[0];
    const matchedLighting = LIGHTING_PRESETS.find(l => l.id === preset.lightingId) || LIGHTING_PRESETS[0];

    setConfig({
      selectedArtwork: matchedArtwork,
      customUploadedUrl: null,
      material: matchedMat,
      width: preset.width,
      bevelDepth: preset.bevelDepth,
      matteSize: preset.matteSize,
      matteColor: matchedMatteColor,
      lighting: matchedLighting,
      shadowDepth: preset.shadowDepth,
      backlightIntensity: preset.backlightIntensity,
      filmGrainIntensity: preset.filmGrainIntensity,
      glareReduction: 0.4,
      frameAspectRatio: preset.frameAspectRatio,
      glareVisible: true,
      matteVisible: true
    });
    setActivePresetId(presetId);
  };

  // Sync active preset highlighting
  useEffect(() => {
    // If user changes configuration manually, de-select the active preset highlight
    // unless they still match exactly.
    const activePreset = NOIR_FRAME_PRESETS.find(p => p.id === activePresetId);
    if (activePreset) {
      if (
        config.material.id !== activePreset.materialId ||
        config.width !== activePreset.width ||
        config.bevelDepth !== activePreset.bevelDepth ||
        config.matteSize !== activePreset.matteSize ||
        config.matteColor.id !== activePreset.matteColorId ||
        config.lighting.id !== activePreset.lightingId ||
        config.frameAspectRatio !== activePreset.frameAspectRatio
      ) {
        setActivePresetId('');
      }
    }
  }, [config, activePresetId]);

  // Handle image uploaded file
  const processFile = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      const url = URL.createObjectURL(file);
      setConfig(prev => ({
        ...prev,
        customUploadedUrl: url
      }));
      setCustomArtName(file.name.replace(/\.[^/.]+$/, ""));
      setActivePresetId('');
    }
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const triggerFileUpload = () => {
    fileInputRef.current?.click();
  };

  // 3D Tilt Glare Calculation based on cursor position over stage
  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  // Pricing based on width, matte padding and materials
  const calculatePrice = () => {
    const rawArea = 1000 + (config.width * 14) + (config.matteSize * 8);
    return Math.round(rawArea * config.material.costMultipliers);
  };

  const handleSimulateOrder = () => {
    setOrderPlaced(true);
    setTimeout(() => {
      setOrderPlaced(false);
      setShowCertificate(true);
    }, 2800);
  };

  const handleTriggerExport = () => {
    setIsExporting(true);
    try {
      const htmlContent = generateStandaloneHtml();
      const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'Noir_Frame_Bespoke_Configurator.html');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Failed to export HTML', err);
    }
    setTimeout(() => {
      setIsExporting(false);
    }, 2000);
  };

  // Generate CSS filter based on selected luxury filter
  const getFilterStyle = () => {
    switch (selectedFilter) {
      case 'noir': return 'grayscale(100%) contrast(125%) brightness(95%)';
      case 'chiaroscuro': return 'contrast(150%) brightness(85%) sepia(20%)';
      case 'gilt': return 'sepia(35%) contrast(110%) hue-rotate(5deg) saturate(135%)';
      case 'lowkey': return 'brightness(70%) contrast(130%) saturate(70%)';
      default: return 'none';
    }
  };

  return (
    <div className="relative min-h-screen bg-[#070709] text-neutral-100 overflow-hidden font-sans select-none flex flex-col">
      {/* Background Subtle Ambiance Spotlight */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80vw] h-[50vh] bg-radial from-[#cfac62]/4 to-transparent blur-3xl pointer-events-none" />

      {/* Global Cinematic Film Grain Filter with customizable intensity */}
      <div 
        className="custom-film-grain mix-blend-overlay" 
        style={{ opacity: config.filmGrainIntensity * 0.4 }} 
      />

      {/* Header Bar */}
      <header className="relative z-10 flex flex-col md:flex-row items-center justify-between px-6 py-5 border-b border-neutral-900 bg-black/40 backdrop-blur-md">
        <div className="flex items-center space-x-4 mb-4 md:mb-0">
          <div className="relative h-11 w-11 flex-shrink-0 bg-neutral-950 rounded border border-neutral-800 p-1 overflow-hidden">
            <img 
              src={NOIR_LOGO_PATH} 
              alt="NOIR FRAME Logo Layout" 
              className="w-full h-full object-cover rounded-sm scale-110" 
              referrerPolicy="no-referrer"
              onError={(e) => {
                // Fallback to stylized box if image isn't loaded yet
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-serif-lux text-xl tracking-[0.25em] text-neutral-200">NOIR FRAME</span>
              <span className="text-[9px] font-mono px-1.5 py-0.5 border border-amber-500/30 text-amber-500/80 rounded bg-amber-950/20">ATELIER</span>
            </div>
            <p className="text-[10px] tracking-widest text-neutral-500 font-mono uppercase mt-0.5">3D Bespoke Luxury Configuration</p>
          </div>
        </div>

        {/* Global Coordinates & Real-time active preset indicators */}
        <div className="flex items-center space-x-6 text-[11px] font-mono text-neutral-500">
          <div className="hidden lg:block border-l border-neutral-800 pl-4">
            <span className="text-neutral-400">LATITUDE STATS:</span> 45°27&apos;51&quot; N (MILAN)
          </div>
          <div className="hidden sm:block border-l border-neutral-800 pl-4">
            <span className="text-neutral-400">SPEC N°:</span> <span className="text-neutral-300">NF-2026.{(config.width * config.matteSize).toString(16).toUpperCase()}</span>
          </div>
          <div className="border-l border-neutral-800 pl-4 flex items-center space-x-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
            <span className="text-[#cfac62]">PERSISTENT 4K LUX</span>
          </div>
        </div>
      </header>

      {/* Main Workspace Layout */}
      <main className="flex-1 flex flex-col lg:flex-row h-full min-h-0 relative z-10">
        
        {/* Left Interactive Configurator Panel */}
        <section id="config-panel" className="w-full lg:w-[460px] border-r border-neutral-900 bg-[#09090b]/90 backdrop-blur-md flex flex-col xl:h-[calc(100vh-86px)] overflow-y-auto">
          
          {/* Top Config Navigation tabs */}
          <div className="flex border-b border-neutral-900 text-xs font-mono">
            <button 
              id="tab-presets"
              onClick={() => setActiveTab('presets')}
              className={`flex-1 py-4 text-center border-b-2 transition-all ${
                activeTab === 'presets' 
                  ? 'border-[#cfac62] text-neutral-100 bg-neutral-900/30' 
                  : 'border-transparent text-neutral-500 hover:text-neutral-300'
              }`}
            >
              Curated Presets
            </button>
            <button 
              id="tab-artwork"
              onClick={() => setActiveTab('artwork')}
              className={`flex-1 py-4 text-center border-b-2 transition-all ${
                activeTab === 'artwork' 
                  ? 'border-[#cfac62] text-neutral-100 bg-neutral-900/30' 
                  : 'border-transparent text-neutral-500 hover:text-neutral-300'
              }`}
            >
              Art & Imagery
            </button>
            <button 
              id="tab-frame"
              onClick={() => setActiveTab('frame')}
              className={`flex-1 py-4 text-center border-b-2 transition-all ${
                activeTab === 'frame' 
                  ? 'border-[#cfac62] text-neutral-100 bg-neutral-900/30' 
                  : 'border-transparent text-neutral-500 hover:text-neutral-300'
              }`}
            >
              Borders & Mat
            </button>
            <button 
              id="tab-lighting"
              onClick={() => setActiveTab('lighting')}
              className={`flex-1 py-4 text-center border-b-2 transition-all ${
                activeTab === 'lighting' 
                  ? 'border-[#cfac62] text-neutral-100 bg-neutral-900/30' 
                  : 'border-transparent text-neutral-500 hover:text-neutral-300'
              }`}
            >
              Atmosphere
            </button>
          </div>

          {/* Config Content Panel */}
          <div className="p-6 flex-1 space-y-7">
            
            {/* TAB 1: CURATED GALLERY PRESETS */}
            {activeTab === 'presets' && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-neutral-400 flex items-center space-x-2">
                    <Sparkles className="w-3.5 h-3.5 text-[#cfac62]" />
                    <span>L&apos;Atelier Presets</span>
                  </h3>
                  <p className="text-xs text-neutral-500 mt-1 font-serif-body italic">
                    Carefully synchronized framing packages highlighting premium museum standards.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  {NOIR_FRAME_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      onClick={() => handleApplyPreset(preset.id)}
                      className={`group relative text-left p-4 rounded border transition-all duration-300 ${
                        activePresetId === preset.id
                          ? 'bg-neutral-900/40 border-[#cfac62] shadow-[0_0_15px_rgba(207,172,98,0.1)]'
                          : 'bg-neutral-950 border-neutral-900 hover:border-neutral-700'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-serif-lux text-sm tracking-wider text-neutral-200 group-hover:text-[#edd49e] transition-colors">
                          {preset.name}
                        </span>
                        {activePresetId === preset.id && (
                          <span className="flex items-center space-x-1 text-[10px] font-mono text-[#cfac62]">
                            <Check className="w-3 h-3" />
                            <span>ACTIVE STAGE</span>
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-neutral-500 mt-1 font-serif-body leading-relaxed">
                        {preset.description}
                      </p>

                      <div className="mt-3 pt-3 border-t border-neutral-900/60 flex items-center justify-between text-[10px] font-mono text-neutral-400">
                        <span>MATTE: {preset.matteSize}mm</span>
                        <span>FRAME: {preset.width}mm</span>
                        <span className="text-neutral-500 capitalize">{preset.bevelDepth.replace('-', ' ')}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* TAB 2: ART & IMAGERY SELECTOR */}
            {activeTab === 'artwork' && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-neutral-400 flex items-center space-x-2">
                    <Compass className="w-3.5 h-3.5 text-[#cfac62]" />
                    <span>Curated Museum Catalog</span>
                  </h3>
                  <p className="text-xs text-neutral-500 mt-1 font-serif-body italic">
                    Select highly dramatic, curated monochrome architecture or golden abstract brush works.
                  </p>
                </div>

                {/* Grid of Curated Works */}
                <div className="grid grid-cols-2 gap-3">
                  {CURATED_ARTWORKS.map((art) => (
                    <button
                      key={art.id}
                      onClick={() => {
                        setConfig(prev => ({
                          ...prev,
                          selectedArtwork: art,
                          customUploadedUrl: null
                        }));
                        setActivePresetId('');
                      }}
                      className={`group relative aspect-square rounded overflow-hidden border text-left flex flex-col justify-end p-2 transition-all ${
                        config.selectedArtwork.id === art.id && !config.customUploadedUrl
                          ? 'border-[#cfac62] ring-1 ring-[#cfac62]/30'
                          : 'border-neutral-900 hover:border-neutral-700'
                      }`}
                    >
                      <img 
                        src={art.url} 
                        alt={art.title} 
                        className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                      
                      <div className="relative z-10 text-[10px] space-y-0.5">
                        <p className="text-neutral-400 font-mono text-[9px] uppercase tracking-wider">{art.category}</p>
                        <p className="text-white font-medium line-clamp-1">{art.title}</p>
                        <p className="text-neutral-400 font-serif-body italic line-clamp-1">{art.artist}</p>
                      </div>
                    </button>
                  ))}
                </div>

                {/* Custom User Upload Area */}
                <div className="pt-4 border-t border-neutral-900">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-400 mb-3 flex items-center space-x-2">
                    <Upload className="w-3.5 h-3.5 text-neutral-400" />
                    <span>Upload Custom Masterpiece</span>
                  </h4>
                  <div 
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
                    onClick={triggerFileUpload}
                    className={`border border-dashed rounded-lg p-6 text-center cursor-pointer transition-all ${
                      config.customUploadedUrl 
                        ? 'border-[#cfac62] bg-neutral-900/10' 
                        : 'border-neutral-800 hover:border-neutral-700 bg-neutral-950/25'
                    }`}
                  >
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      onChange={handleFileChange} 
                      accept="image/*" 
                      className="hidden" 
                    />
                    <Upload className="w-6 h-6 mx-auto mb-2 text-neutral-500" />
                    <p className="text-xs text-neutral-300 font-medium">
                      {config.customUploadedUrl ? 'Replace current image' : 'Drag & drop your imagery here'}
                    </p>
                    <p className="text-[10px] text-neutral-500 mt-1">
                      Supports JPG, PNG, WEBP (Maximum size 12MB)
                    </p>
                    {config.customUploadedUrl && (
                      <div className="mt-3 inline-flex items-center space-x-2 px-2.5 py-1 rounded bg-neutral-900 border border-neutral-800 text-[10px] font-mono text-[#cfac62]">
                        <span className="w-1.5 h-1.5 bg-[#cfac62] rounded-full" />
                        <span className="max-w-[150px] truncate">{customArtName}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Deluxe Image Filters */}
                <div className="pt-4 border-t border-neutral-900">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-400 mb-3">
                    Cinematic Photographic Filters
                  </h4>
                  <div className="grid grid-cols-4 gap-2 text-[10px] font-mono">
                    {[
                      { id: 'none', label: 'Original' },
                      { id: 'noir', label: 'Noir' },
                      { id: 'chiaroscuro', label: 'Chiaroscuro' },
                      { id: 'gilt', label: 'Gilt Leaf' },
                    ].map(f => (
                      <button
                        key={f.id}
                        onClick={() => setSelectedFilter(f.id)}
                        className={`py-2 rounded border text-center transition-all ${
                          selectedFilter === f.id
                            ? 'bg-neutral-900/60 border-[#cfac62] text-white'
                            : 'bg-black/40 border-neutral-900 text-neutral-500 hover:text-neutral-300'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Aspect Ratio Configurator */}
                <div className="pt-4 border-t border-neutral-900">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-400 mb-3">
                    Stage Dimensions (Aspect Ratio)
                  </h4>
                  <div className="grid grid-cols-4 gap-2 text-xs font-mono">
                    {[
                      { value: '1:1', label: 'Square (1:1)' },
                      { value: '4:3', label: 'Gallery (4:3)' },
                      { value: '3:4', label: 'Portrait (3:4)' },
                      { value: '16:9', label: 'Cinematic (16:9)' },
                    ].map(ratio => (
                      <button
                        key={ratio.value}
                        onClick={() => setConfig(prev => ({ ...prev, frameAspectRatio: ratio.value as any }))}
                        className={`py-2 px-1 rounded border text-center text-[10px] transition-all ${
                          config.frameAspectRatio === ratio.value
                            ? 'bg-neutral-900/60 border-[#cfac62] text-white'
                            : 'bg-black/40 border-neutral-900 text-neutral-500 hover:text-neutral-300'
                        }`}
                      >
                        {ratio.label}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 3: FRAME MATERIALS & MATTE */}
            {activeTab === 'frame' && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                {/* Section 1: Frame Profile Material */}
                <div>
                  <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-neutral-400 flex items-center space-x-2">
                    <Sliders className="w-3.5 h-3.5 text-[#cfac62]" />
                    <span>L&apos;alliage - Precious Material</span>
                  </h3>
                  <p className="text-xs text-neutral-500 mt-1 font-serif-body italic">
                    Genuine gold foils, sandblasted palladium finishes, and gloss onyx liquid castings.
                  </p>
                </div>

                {/* Material Selection Pills */}
                <div className="space-y-2">
                  {FRAME_MATERIALS.map((mat) => (
                    <button
                      key={mat.id}
                      onClick={() => {
                        setConfig(prev => ({ ...prev, material: mat }));
                        setActivePresetId('');
                      }}
                      className={`w-full flex items-center justify-between p-3.5 rounded border transition-all ${
                        config.material.id === mat.id
                          ? 'bg-neutral-900/40 border-[#cfac62] shadow-[0_0_10px_rgba(207,172,98,0.05)]'
                          : 'bg-neutral-950 border-neutral-900 hover:border-neutral-800'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <span 
                          className="w-4 h-4 rounded-full border border-white/20 shadow-inner flex-shrink-0"
                          style={{ 
                            background: `linear-gradient(135deg, ${mat.color} 0%, rgba(20,20,20,0.8) 100%)` 
                          }}
                        />
                        <div className="text-left">
                          <p className="text-xs font-serif-lux tracking-wider font-medium text-neutral-200">
                            {mat.name}
                          </p>
                          <p className="text-[10px] text-neutral-500 font-mono">{mat.textureLabel}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] font-mono text-[#cfac62]">
                          x{mat.costMultipliers.toFixed(1)} MULT
                        </span>
                      </div>
                    </button>
                  ))}
                </div>

                {/* Section 2: Matte Framing Backboard */}
                <div className="pt-4 border-t border-neutral-900">
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-400">
                      Fine Linen Matte Tone
                    </h4>
                    <button 
                      onClick={() => setConfig(prev => ({ ...prev, matteVisible: !prev.matteVisible }))}
                      className="text-[10px] font-mono text-neutral-400 hover:text-neutral-200 flex items-center space-x-1"
                    >
                      {config.matteVisible ? <Eye className="w-3 h-3 text-[#cfac62]" /> : <EyeOff className="w-3 h-3" />}
                      <span>{config.matteVisible ? 'VISIBLE' : 'HIDDEN'}</span>
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-4 gap-2">
                    {MATTE_COLORS.map((col) => (
                      <button
                        key={col.id}
                        disabled={!config.matteVisible}
                        onClick={() => setConfig(prev => ({ ...prev, matteColor: col }))}
                        className={`p-2.5 rounded border flex flex-col items-center justify-center transition-all ${
                          !config.matteVisible 
                            ? 'opacity-30 cursor-not-allowed' 
                            : config.matteColor.id === col.id 
                              ? 'border-[#cfac62] bg-neutral-900/40' 
                              : 'border-neutral-900 bg-black/40 hover:border-neutral-700'
                        }`}
                      >
                        <span 
                          className="w-4 h-4 rounded-sm border border-neutral-950 mb-1.5"
                          style={{ backgroundColor: col.hex }}
                        />
                        <span className="text-[9px] font-mono text-neutral-400 text-center truncate w-full">
                          {col.name.split(' ')[0]}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Section 3: Dimensional Sliders */}
                <div className="pt-4 border-t border-neutral-900 space-y-4">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-400">
                    Bespoke Sizing Profile
                  </h4>

                  {/* Slider: Frame Width */}
                  <div>
                    <div className="flex justify-between text-[11px] font-mono text-neutral-400 mb-1">
                      <span>FRAME PROFILE WIDTH:</span>
                      <span className="text-neutral-200 font-medium">{config.width} mm</span>
                    </div>
                    <input 
                      type="range" 
                      min="12" 
                      max="60" 
                      value={config.width}
                      onChange={(e) => setConfig(prev => ({ ...prev, width: parseInt(e.target.value) }))}
                      className="w-full accent-[#cfac62]"
                    />
                  </div>

                  {/* Slider: Matte Size */}
                  {config.matteVisible && (
                    <div>
                      <div className="flex justify-between text-[11px] font-mono text-neutral-400 mb-1">
                        <span>MATTE PADDING DEPTH:</span>
                        <span className="text-neutral-200 font-medium">{config.matteSize} mm</span>
                      </div>
                      <input 
                        type="range" 
                        min="10" 
                        max="80" 
                        value={config.matteSize}
                        onChange={(e) => setConfig(prev => ({ ...prev, matteSize: parseInt(e.target.value) }))}
                        className="w-full accent-[#cfac62]"
                      />
                    </div>
                  )}

                  {/* Frame Wood Bevel Level */}
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-400 mt-2 mb-2">
                        Profile Mold & Bevel cut
                    </h4>
                    <div className="grid grid-cols-4 gap-1.5 text-[10px] font-mono">
                      {[
                        { id: 'flat', label: 'Flat Zero' },
                        { id: 'bevel-1', label: 'Single cut' },
                        { id: 'bevel-2', label: 'Step mold' },
                        { id: 'bevel-triple', label: 'Atelier Trip' },
                      ].map(bevel => (
                        <button
                          key={bevel.id}
                          onClick={() => setConfig(prev => ({ ...prev, bevelDepth: bevel.id as any }))}
                          className={`py-2 px-1 rounded border text-center transition-all ${
                            config.bevelDepth === bevel.id
                              ? 'bg-neutral-900/40 border-[#cfac62] text-white'
                              : 'bg-black/40 border-neutral-900 text-neutral-500 hover:text-neutral-300'
                          }`}
                        >
                          {bevel.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 4: LIGHTING & ATOMSPHERE */}
            {activeTab === 'lighting' && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-neutral-400 flex items-center space-x-2">
                    <Layers className="w-3.5 h-3.5 text-[#cfac62]" />
                    <span>Ambiance & Photographic Grain</span>
                  </h3>
                  <p className="text-xs text-neutral-500 mt-1 font-serif-body italic">
                    Adjust the studio beam angle, backlight glare reflections, and granular atmospheric film.
                  </p>
                </div>

                {/* Lighting Preset selection */}
                <div className="space-y-2">
                  {LIGHTING_PRESETS.map((light) => (
                    <button
                      key={light.id}
                      onClick={() => setConfig(prev => ({ ...prev, lighting: light }))}
                      className={`w-full text-left p-3.5 rounded border transition-all ${
                        config.lighting.id === light.id
                          ? 'bg-neutral-900/40 border-[#cfac62] shadow-[0_0_10px_rgba(207,172,98,0.05)]'
                          : 'bg-neutral-950 border-neutral-900 hover:border-neutral-800'
                      }`}
                    >
                      <p className="text-xs font-semibold text-neutral-200 flex items-center space-x-2">
                        <span 
                          className="w-2.5 h-2.5 rounded-full" 
                          style={{ backgroundColor: light.glowColor.includes('rgba') ? 'orange' : 'white' }}
                        />
                        <span>{light.name}</span>
                      </p>
                      <p className="text-[10px] text-neutral-500 mt-1 leading-relaxed">
                        {light.description}
                      </p>
                    </button>
                  ))}
                </div>

                {/* Backlight Intensity / 3D shadow Sliders */}
                <div className="pt-4 border-t border-neutral-900 space-y-4">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-400">
                    Atmosphere Fine Tuning
                  </h4>

                  {/* Slider: Shadow Depth */}
                  <div>
                    <div className="flex justify-between text-[11px] font-mono text-neutral-400 mb-1">
                      <span>3D WALL DISTANCE (ELEVATE):</span>
                      <span className="text-neutral-200 font-medium">{config.shadowDepth} px</span>
                    </div>
                    <input 
                      type="range" 
                      min="15" 
                      max="100" 
                      value={config.shadowDepth}
                      onChange={(e) => setConfig(prev => ({ ...prev, shadowDepth: parseInt(e.target.value) }))}
                      className="w-full accent-[#cfac62]"
                    />
                  </div>

                  {/* Slider: Backlight Aura */}
                  <div>
                    <div className="flex justify-between text-[11px] font-mono text-neutral-400 mb-1">
                      <span>BACKLIGHT AURA BRIGHTNESS:</span>
                      <span className="text-neutral-200 font-medium">{Math.round(config.backlightIntensity * 100)} %</span>
                    </div>
                    <input 
                      type="range" 
                      min="0" 
                      max="100" 
                      value={config.backlightIntensity * 100}
                      onChange={(e) => setConfig(prev => ({ ...prev, backlightIntensity: parseFloat(e.target.value) / 100 }))}
                      className="w-full accent-[#cfac62]"
                    />
                  </div>

                  {/* Slider: Film Grain Intensity */}
                  <div>
                    <div className="flex justify-between text-[11px] font-mono text-neutral-400 mb-1">
                      <span>FILM GRAIN OPACITY:</span>
                      <span className="text-neutral-200 font-medium">{Math.round(config.filmGrainIntensity * 100)} %</span>
                    </div>
                    <input 
                      type="range" 
                      min="0" 
                      max="100" 
                      value={config.filmGrainIntensity * 100}
                      onChange={(e) => setConfig(prev => ({ ...prev, filmGrainIntensity: parseFloat(e.target.value) / 100 }))}
                      className="w-full accent-[#cfac62]"
                    />
                  </div>

                  {/* Glass Glare Reflections Toggle */}
                  <div className="flex items-center justify-between pt-2">
                    <div>
                      <h5 className="text-xs text-neutral-200 font-mono">Glossy Gallery Glare</h5>
                      <p className="text-[10px] text-neutral-500 font-serif-body">Reflects overhead lighting paths depending on mouse coordinates.</p>
                    </div>
                    <button
                      onClick={() => setConfig(prev => ({ ...prev, glareVisible: !prev.glareVisible }))}
                      className={`relative w-11 h-6 rounded-full transition-colors flex items-center p-1 ${
                        config.glareVisible ? 'bg-[#cfac62]' : 'bg-neutral-800'
                      }`}
                    >
                      <span className={`w-4 h-4 rounded-full bg-white shadow-md transform transition-transform ${
                        config.glareVisible ? 'translate-x-[20px]' : 'translate-x-0'
                      }`} />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

          </div>

          {/* Pricing & Order Module Sticky Footer */}
          <div className="border-t border-neutral-900 bg-black/70 p-6 space-y-4">
            <div className="flex justify-between items-baseline mb-2">
              <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Atelier Estimate</span>
              <div className="text-right">
                <span className="font-serif-lux text-2xl tracking-wider text-[#cfac62]">${calculatePrice().toLocaleString()}</span>
                <span className="text-[10px] font-mono text-neutral-400 ml-1">USD</span>
              </div>
            </div>

            <div className="flex space-x-3">
              <button
                id="btn-simulate-order"
                onClick={handleSimulateOrder}
                disabled={orderPlaced}
                className="flex-1 bg-gradient-to-r from-[#cfac62] to-[#ba9443] hover:from-[#edd49e] hover:to-[#cfac62] text-black font-semibold text-xs py-3.5 px-4 rounded transition-all tracking-[0.1em] uppercase flex items-center justify-center space-x-2"
              >
                {orderPlaced ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>FORGING BRASS...</span>
                  </>
                ) : (
                  <span>ORDER BESPOKE CAST</span>
                )}
              </button>

              <button
                id="btn-blueprint"
                onClick={handleTriggerExport}
                className="bg-neutral-900 hover:bg-neutral-800 border border-[#cfac62]/30 text-[#cfac62] py-3.5 px-4 rounded transition-all flex items-center space-x-2"
                title="Export Standalone HTML (Fiverr Presentation File)"
              >
                {isExporting ? <RefreshCw className="w-4 h-4 animate-spin" /> : <BookOpen className="w-4 h-4" />}
                <span className="text-[10px] font-mono font-semibold uppercase tracking-wider">Export Fiverr Gig HTML</span>
              </button>
            </div>
            
            <p className="text-[9px] text-neutral-500 text-center font-mono">
              ★ Handcrafted in Milan. Complimentary climate-controlled white-glove crate delivery.
            </p>
          </div>

        </section>

        {/* Right Stage Panel (The Floating Art Object display) */}
        <section 
          id="stage-panel" 
          ref={stageRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="flex-1 bg-[#0b0b0e] flex flex-col items-center justify-center p-6 xl:p-12 relative overflow-hidden"
        >
          {/* Virtual Textured Wallpaper Background Layer */}
          <div className="absolute inset-0 bg-neutral-950 opacity-45 pointer-events-none" />
          
          {/* Micro Geometric grid to enhance structural museum atmosphere */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.012)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.012)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

          {/* 3D Dynamic Backlight Glow depending on frame options */}
          <div 
            className="absolute transition-all duration-700 blur-[80px] pointer-events-none opacity-80"
            style={{
              width: config.frameAspectRatio === '16:9' ? '70%' : '50%',
              height: config.frameAspectRatio === '16:9' ? '50%' : '55%',
              background: `radial-gradient(circle, ${config.lighting.glowColor} 0%, transparent 70%)`,
              opacity: config.backlightIntensity * 1.5,
              transform: `scale(${1 + config.backlightIntensity * 0.3})`
            }}
          />

          {/* Core Hanging Masterpiece Container */}
          <div className="relative flex items-center justify-center w-full max-w-2xl">
            
            {/* The 3D Bevel Master Stage Element */}
            <motion.div
              layout
              style={{
                boxShadow: `
                  0px ${config.shadowDepth / 3}px ${config.shadowDepth / 1.5}px rgba(0, 0, 0, 0.85),
                  0px ${config.shadowDepth / 1.2}px ${config.shadowDepth * 1.5}px rgba(0, 0, 0, 0.45),
                  0px 0px 40px ${config.lighting.glowColor}
                `,
                padding: `${config.width}px`
              }}
              animate={{
                rotateX: isHovered ? (mousePos.y - 50) * -0.06 : 0,
                rotateY: isHovered ? (mousePos.x - 50) * 0.06 : 0,
              }}
              transition={{ type: 'spring', damping: 25, stiffness: 80 }}
              className={`relative bg-[#0d0d0f] transition-all duration-300 transform rounded-sm flex flex-col items-center justify-center overflow-hidden`}
            >
              
              {/* Material Specific Metallic Border Gradients layer */}
              <div 
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: config.material.id === 'mat-gilded-gold' 
                    ? `linear-gradient(135deg, #cfac62 0%, #edd49e 25%, #8f6c2c 50%, #edd49e 75%, #cfac62 100%)`
                    : config.material.id === 'mat-obsidian-onyx'
                      ? `linear-gradient(135deg, #222226 0%, #0d0d10 30%, #44444a 50%, #0d0d10 80%, #1c1c1f 100%)`
                      : config.material.id === 'mat-champagne-satin'
                        ? `linear-gradient(135deg, #dfd7cc 0%, #baae9e 35%, #e6dfd5 60%, #a29686 100%)`
                        : config.material.id === 'mat-brushed-bronze'
                          ? `linear-gradient(135deg, #7c5c43 0%, #513824 35%, #8f6d53 60%, #3e2817 100%)`
                          : `linear-gradient(135deg, #d3d3d8 0%, #9ca0a6 35%, #e1e3e6 60%, #767a7f 100%)`, // Palladium
                  opacity: 0.95
                }}
              />

              {/* Multiple layered inner borders to simulate physical 3D high-end cuts */}
              {config.bevelDepth !== 'flat' && (
                <div 
                  className={`absolute pointer-events-none rounded-[1px]`} 
                  style={{
                    inset: '4px',
                    border: '1px solid rgba(255,255,255,0.08)',
                    boxShadow: 'inset 0 0 10px rgba(0,0,0,0.8), inset 0 0 4px rgba(0,0,0,0.9)',
                  }}
                />
              )}

              {config.bevelDepth === 'bevel-2' && (
                <div 
                  className="absolute pointer-events-none" 
                  style={{
                    inset: '8px',
                    border: '2px solid rgba(0,0,0,0.5)',
                    boxShadow: '0 0 6px rgba(255,255,255,0.08)',
                  }}
                />
              )}

              {config.bevelDepth === 'bevel-triple' && (
                <>
                  <div 
                    className="absolute pointer-events-none" 
                    style={{
                      inset: '6px',
                      border: '1px solid rgba(0,0,0,0.6)',
                      boxShadow: 'inset 0 0 3px rgba(255,255,255,0.12)',
                    }}
                  />
                  <div 
                    className="absolute pointer-events-none" 
                    style={{
                      inset: '12px',
                      border: '2.5px solid rgba(0,0,0,0.45)',
                      boxShadow: '0 0 8px rgba(0,0,0,0.9)',
                    }}
                  />
                </>
              )}

              {/* The Inner Matte & Artwork core board */}
              <div 
                className={`transition-all duration-500 overflow-hidden flex items-center justify-center relative ${
                  config.matteVisible ? config.matteColor.className : 'bg-black'
                }`}
                style={{
                  padding: config.matteVisible ? `${config.matteSize}px` : '0px',
                  boxShadow: 'inset 0px 5px 25px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.4)'
                }}
              >
                
                {/* Visual shadow drop edge for the artwork within the linen matte pad */}
                {config.matteVisible && (
                  <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_12px_rgba(0,0,0,0.85)]" />
                )}

                {/* Center Image */}
                <div 
                  className={`relative overflow-hidden transition-all duration-300 shadow-[2px_4px_16px_rgba(0,0,0,0.8)]`}
                  style={{
                    aspectRatio: config.frameAspectRatio === '1:1' ? '1/1' : 
                                 config.frameAspectRatio === '4:3' ? '4/3' : 
                                 config.frameAspectRatio === '3:4' ? '3/4' : '16/9',
                    width: '320px'
                  }}
                >
                  <img 
                    src={config.customUploadedUrl || config.selectedArtwork.url} 
                    alt="Active Showcase Artwork Frame" 
                    className="w-full h-full object-cover select-none transition-all duration-700"
                    style={{ 
                      filter: getFilterStyle(),
                      opacity: 0.94
                    }}
                    referrerPolicy="no-referrer"
                  />

                  {/* Atmospheric Film Grain inside photograph area */}
                  <div 
                    className="custom-film-grain mix-blend-color-burn" 
                    style={{ opacity: config.filmGrainIntensity * 0.35 }} 
                  />

                  {/* Dynamic Gloss Glare Overlay */}
                  {config.glareVisible && (
                    <div 
                      className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/8 to-white/18 pointer-events-none mix-blend-overlay transition-all duration-300"
                      style={{
                        transform: `skewX(-20deg) translateX(${(mousePos.x - 50) * 0.8}%) translateY(${(mousePos.y - 50) * 0.6}%)`,
                        opacity: 1 - config.glareReduction
                      }}
                    />
                  )}

                  {/* Curated Spotlight Filter Casting Shadow Over Image */}
                  <div 
                    className="absolute inset-0 pointer-events-none mix-blend-soft-light transition-all duration-700"
                    style={{ background: config.lighting.angle }}
                  />

                  {/* Image Shadow Bevel border */}
                  <div className="absolute inset-0 border border-black/50 pointer-events-none" />
                </div>

              </div>

            </motion.div>

          </div>

          {/* Under-frame Stats Specs display panel */}
          <div className="mt-14 w-full max-w-sm text-center font-mono text-[10px] text-neutral-500 space-y-2 relative z-10 bg-black/40 backdrop-blur-sm p-4 rounded border border-neutral-900">
            <div className="flex justify-between border-b border-neutral-900/60 pb-1.5">
              <span>ACTIVE ARTWORK:</span> 
              <span className="text-neutral-300 font-medium">
                {config.customUploadedUrl ? customArtName : config.selectedArtwork.title}
              </span>
            </div>
            <div className="flex justify-between border-b border-neutral-900/60 pb-1.5">
              <span>ARTIST/CREATOR:</span> 
              <span className="text-neutral-300 font-serif-body italic">
                {config.customUploadedUrl ? 'User Upload' : config.selectedArtwork.artist}
              </span>
            </div>
            <div className="flex justify-between border-b border-neutral-900/60 pb-1.5">
              <span>PRECIOSITY MATERIALS:</span> 
              <span className="text-[#cfac62] font-semibold">{config.material.name}</span>
            </div>
            <div className="flex justify-between pb-0.5">
              <span>DIMENSIONS:</span> 
              <span className="text-neutral-300">
                {config.frameAspectRatio === '1:1' ? '600 x 600 mm' : 
                 config.frameAspectRatio === '4:3' ? '800 x 600 mm' : 
                 config.frameAspectRatio === '3:4' ? '600 x 800 mm' : '1060 x 600 mm'}
              </span>
            </div>
          </div>

          {/* Dynamic Interactive HUD controls on stage bottom right */}
          <div className="absolute bottom-4 right-4 text-[10px] font-mono text-neutral-600 space-y-1">
            <p>PULL GLOW: {Math.round(config.lighting.intensity * 100)}%</p>
            <p className="flex items-center space-x-1">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping" />
              <span>STAGE RENDER ACTIVE</span>
            </p>
          </div>

        </section>

      </main>

      {/* Modern Pop-ups and overlays */}
      <AnimatePresence>
        
        {/* Certificate of Authenticity Modal */}
        {showCertificate && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="relative max-w-lg w-full bg-[#0d0d10] border border-[#cfac62]/40 rounded p-8 md:p-10 shadow-2xl text-center space-y-6"
            >
              <div className="custom-film-grain opacity-20" />
              <div className="absolute top-4 right-4">
                <button 
                  onClick={() => setShowCertificate(false)} 
                  className="text-neutral-400 hover:text-[#cfac62] font-mono text-xs p-2 uppercase"
                >
                  [ Close ]
                </button>
              </div>

              {/* Certificate contents patterned after high fashion */}
              <div className="border border-[#cfac62]/20 p-6 space-y-6">
                <div className="flex justify-center mb-2">
                  <div className="h-14 w-14 bg-neutral-950 rounded border border-neutral-800 p-1">
                    <img 
                      src={NOIR_LOGO_PATH} 
                      alt="Noir Frame Gold Mark" 
                      className="w-full h-full object-cover scale-110" 
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <h2 className="font-serif-lux text-xl tracking-[0.3em] text-[#cfac62]">NOIR FRAME</h2>
                  <p className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest">Atelier de Prestige - Milan</p>
                </div>

                <div className="w-12 h-px bg-[#cfac62]/30 mx-auto my-3" />

                <h3 className="font-serif-lux text-lg tracking-wider text-neutral-200">
                  Certificate of Authenticity
                </h3>
                
                <p className="text-xs text-neutral-400 font-serif-body leading-relaxed max-w-sm mx-auto">
                  This document verifies the registered bespoke casting configuration of <strong className="text-neutral-200">{config.customUploadedUrl ? customArtName : config.selectedArtwork.title}</strong>, framed in authentic raw <strong className="text-neutral-200">{config.material.name}</strong> with museum premium glare reduction layers.
                </p>

                <div className="grid grid-cols-2 gap-4 text-left font-mono text-[9px] text-neutral-500 pt-4 border-t border-neutral-900/60 max-w-xs mx-auto">
                  <div>
                    <p>SPEC IDENTIFIER</p>
                    <p className="text-neutral-300">NF-{(config.width * 111).toString(16).toUpperCase()}</p>
                  </div>
                  <div>
                    <p>PRECIOUS FACTOR</p>
                    <p className="text-[#cfac62]">x{config.material.costMultipliers.toFixed(2)} premium</p>
                  </div>
                  <div>
                    <p>MATTE LINEN</p>
                    <p className="text-neutral-300">{config.matteColor.name}</p>
                  </div>
                  <div>
                    <p>ESTIMATED TOTAL</p>
                    <p className="text-neutral-300">${calculatePrice()} USD</p>
                  </div>
                </div>

                {/* Simulated Wax Seal Visual */}
                <div className="pt-6 flex justify-center">
                  <div className="flex items-center space-x-2 text-[10px] font-mono text-[#cfac62]/80 border border-[#cfac62]/30 px-3 py-1.5 rounded-full bg-[#cfac62]/5 uppercase tracking-widest">
                    <Check className="w-3.5 h-3.5 text-[#cfac62]" />
                    <span>Certified Bespoke Asset</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}

      </AnimatePresence>

      {/* Floating Status / User simulation info toast */}
      <AnimatePresence>
        {isExporting && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            className="fixed bottom-6 right-6 z-50 bg-neutral-900/90 border border-[#cfac62]/30 backdrop-blur-md text-white font-mono text-[10px] py-3.5 px-5 rounded shadow-xl flex items-center space-x-3"
          >
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
            <span>EXPORTING STANDALONE FIVERR GIG HTML FILE...</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
