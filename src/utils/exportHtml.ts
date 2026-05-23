export function generateStandaloneHtml(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Noir Frame - High-End Premium 3D Configurator</title>
    <!-- Premium Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@300;400;500;600;700;800&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Inter:wght@200;300;400;500;600&family=JetBrains+Mono:wght@200;300;400;500&display=swap" rel="stylesheet">
    <!-- Tailwind CSS Script -->
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        'serif-lux': ['Cinzel', 'serif'],
                        'serif-body': ['Cormorant Garamond', 'serif'],
                        'sans': ['Inter', 'sans-serif'],
                        'mono': ['JetBrains Mono', 'monospace'],
                    }
                }
            }
        }
    </script>
    <style>
        /* CSS Animations and Custom overrides for a flawless luxury polish */
        @keyframes noise-anim {
            0%, 100% { transform: translate(0, 0); }
            10% { transform: translate(-1%, -1%); }
            20% { transform: translate(-2%, 1%); }
            35% { transform: translate(1%, -2%); }
            50% { transform: translate(-1%, 2%); }
            65% { transform: translate(2%, 1%); }
            80% { transform: translate(1%, 2%); }
            90% { transform: translate(-2%, -2%); }
        }

        .custom-film-grain {
            position: absolute;
            top: -50%;
            left: -50%;
            width: 200%;
            height: 200%;
            background-image: url('data:image/svg+xml,%3Csvg viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noiseFilter"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="4" stitchTiles="stitch"/%3E%3C/filter%3E%3Crect width="100%25" height="100%25" filter="url(%23noiseFilter)" /%3E%3C/svg%3E');
            background-repeat: repeat;
            pointer-events: none;
            animation: noise-anim 0.8s steps(4) infinite;
            mix-blend-mode: overlay;
        }

        .gold-shimmer {
            background: linear-gradient(
                135deg,
                #cfac62 0%,
                #edd49e 25%,
                #cfac62 50%,
                #ba9443 75%,
                #cfac62 100%
            );
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-size: 200% auto;
            animation: shine 8s linear infinite;
        }

        @keyframes shine {
            to {
                background-position: 200% center;
            }
        }

        /* Ambient glowing circles */
        .ambient-box-glow {
            transition: all 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }

        /* Custom luxury range slide track rules */
        input[type="range"] {
            -webkit-appearance: none;
            appearance: none;
            background: #18181b;
            height: 4px;
            border-radius: 2px;
            outline: none;
        }
        input[type="range"]::-webkit-slider-thumb {
            -webkit-appearance: none;
            appearance: none;
            width: 14px;
            height: 14px;
            border-radius: 50%;
            background: #cfac62;
            cursor: pointer;
            border: 1px solid #edd49e;
            transition: all 0.2s;
        }
        input[type="range"]::-webkit-slider-thumb:hover {
            transform: scale(1.15);
            background: #edd49e;
            box-shadow: 0 0 8px rgba(207, 172, 98, 0.4);
        }

        ::-webkit-scrollbar {
            width: 4px;
            height: 4px;
        }
        ::-webkit-scrollbar-track {
            background: #09090b;
        }
        ::-webkit-scrollbar-thumb {
            background: rgba(207, 172, 98, 0.15);
            border-radius: 2px;
        }
        ::-webkit-scrollbar-thumb:hover {
            background: rgba(207, 172, 98, 0.3);
        }
        
        body {
            background-color: #070709;
            color: #f5f5f5;
            overflow-x: hidden;
        }

        /* 3D stage rendering setup */
        .perspective-container {
            perspective: 1200px;
        }
    </style>
</head>
<body class="min-h-screen flex flex-col font-sans select-none relative">
    
    <!-- Background Subtle Ambiance Spotlight -->
    <div class="absolute top-0 left-1/2 -translate-x-1/2 w-[80vw] h-[50vh] bg-[radial-gradient(circle_at_center,rgba(207,172,98,0.035)_0%,transparent_75%)] blur-3xl pointer-events-none"></div>

    <!-- Global Cinematic Film Grain Filter with customizable intensity -->
    <div id="global-film-grain" class="custom-film-grain mix-blend-overlay opacity-10"></div>

    <!-- Header Bar -->
    <header class="relative z-10 flex flex-col md:flex-row items-center justify-between px-6 py-5 border-b border-zinc-900 bg-black/40 backdrop-blur-md">
        <div class="flex items-center space-x-4 mb-4 md:mb-0">
            <div class="relative h-11 w-11 flex-shrink-0 bg-zinc-950 rounded border border-zinc-800 p-2 flex items-center justify-center">
                <!-- Golden Monogram Emblem SVG -->
                <svg class="w-full h-full text-[#cfac62]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="5" y="5" width="90" height="90" rx="4" stroke="currentColor" stroke-width="4" stroke-dasharray="1 1"></rect>
                    <path d="M25 75V25H38L62 75V25H75" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"></path>
                    <circle cx="50" cy="50" r="12" stroke="#edd49e" stroke-width="3" fill="#0c0c0e"></circle>
                    <path d="M46 50H54M50 46V54" stroke="#edd49e" stroke-width="2" stroke-linecap="round"></path>
                </svg>
            </div>
            <div>
                <div class="flex items-center space-x-2">
                    <span class="font-serif-lux text-xl tracking-[0.25em] text-neutral-200">NOIR FRAME</span>
                    <span class="text-[9px] font-mono px-1.5 py-0.5 border border-amber-500/30 text-amber-500/85 rounded bg-amber-950/20">PORTABLE</span>
                </div>
                <p class="text-[10px] tracking-widest text-neutral-500 font-mono uppercase mt-0.5">Offline Cinema Presentation Kit</p>
            </div>
        </div>

        <!-- Global Coordinates & Real-time active preset indicators -->
        <div class="flex items-center space-x-6 text-[11px] font-mono text-neutral-500">
            <div class="hidden lg:block border-l border-zinc-800 pl-4">
                <span class="text-neutral-400">MILAN ATELIER SPEC</span>
            </div>
            <div class="hidden sm:block border-l border-zinc-800 pl-4">
                <span class="text-neutral-400">EXHIBITION KIT:</span> <span id="hud-exhibit-id" class="text-neutral-300">NF-EXPORT.7A1</span>
            </div>
            <div class="border-l border-zinc-800 pl-4 flex items-center space-x-2">
                <span class="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                <span class="text-[#cfac62] tracking-wider font-semibold">FIVERR READY HD</span>
            </div>
        </div>
    </header>

    <!-- Main Workspace Layout -->
    <main class="flex-1 flex flex-col lg:flex-row min-h-0 relative z-10">
        
        <!-- Left Interactive Configurator Panel -->
        <div class="w-full lg:w-[460px] border-r border-zinc-900 bg-[#09090b]/95 backdrop-blur-md flex flex-col">
            
            <!-- Top Config Navigation tabs (vanilla action) -->
            <div class="flex border-b border-zinc-900 text-xs font-mono">
                <button id="tab-presets" onclick="switchTab('presets')" class="flex-1 py-4 text-center border-b-2 transition-all border-[#cfac62] text-neutral-100 bg-neutral-900/30">
                    Presets
                </button>
                <button id="tab-artwork" onclick="switchTab('artwork')" class="flex-1 py-4 text-center border-b-2 transition-all border-transparent text-neutral-500 hover:text-neutral-300">
                    Imagery
                </button>
                <button id="tab-frame" onclick="switchTab('frame')" class="flex-1 py-4 text-center border-b-2 transition-all border-transparent text-neutral-500 hover:text-neutral-300">
                    Profile
                </button>
                <button id="tab-lighting" onclick="switchTab('lighting')" class="flex-1 py-4 text-center border-b-2 transition-all border-transparent text-neutral-500 hover:text-neutral-300">
                    Atmosphere
                </button>
            </div>

            <!-- Config Content Panel -->
            <div class="p-6 flex-1 space-y-7 overflow-y-auto max-h-[calc(100vh-270px)] md:max-h-none">
                
                <!-- SECTION 1: CURATED GALLERY PRESETS -->
                <div id="content-presets" class="space-y-6">
                    <div>
                        <h3 class="text-xs font-mono uppercase tracking-[0.2em] text-neutral-400 flex items-center space-x-2">
                            <span class="text-[#cfac62]">✦</span>
                            <span>L'Atelier Presets</span>
                        </h3>
                        <p class="text-xs text-neutral-500 mt-1 font-serif-body italic">
                            Preselected frame packages highlighting fine gold leaf patterns and black soot charcoal.
                        </p>
                    </div>

                    <div class="grid grid-cols-1 gap-3" id="presets-list">
                        <!-- Presets dynamically generated by script -->
                    </div>
                </div>

                <!-- SECTION 2: ART & IMAGERY SELECTOR -->
                <div id="content-artwork" class="space-y-6 hidden">
                    <div>
                        <h3 class="text-xs font-mono uppercase tracking-[0.2em] text-neutral-400 flex items-center space-x-2">
                            <span class="text-[#cfac62]">◈</span>
                            <span>Curated Masterpiece Catalog</span>
                        </h3>
                        <p class="text-xs text-neutral-500 mt-1 font-serif-body italic">
                            Select dramatic high-contrast art or drag your own custom image.
                        </p>
                    </div>

                    <!-- Grid of Curated Works -->
                    <div class="grid grid-cols-2 gap-3" id="artwork-list">
                        <!-- Artworks dynamically generated -->
                    </div>

                    <!-- Custom User Upload Area -->
                    <div class="pt-4 border-t border-zinc-900">
                        <h4 class="text-xs font-mono uppercase tracking-wider text-neutral-400 mb-3 flex items-center space-x-2">
                            <span>Upload Custom Art</span>
                        </h4>
                        <div onclick="document.getElementById('file-uploader').click()" class="border border-dashed border-zinc-800 hover:border-[#cfac62] rounded-lg p-5 text-center cursor-pointer transition-all bg-zinc-950/40">
                            <input type="file" id="file-uploader" onchange="handleFileUpload(event)" accept="image/*" class="hidden">
                            <span class="text-lg block mb-1">↑</span>
                            <p class="text-xs text-neutral-300 font-medium">Click to upload custom imagery</p>
                            <p class="text-[10px] text-neutral-500 mt-1">Simulates full 3D offline framing instantly</p>
                        </div>
                    </div>

                    <!-- Photographic Toning -->
                    <div class="pt-4 border-t border-zinc-900">
                        <h4 class="text-xs font-mono uppercase tracking-wider text-neutral-400 mb-3">
                            Cinematic Photographic Tone
                        </h4>
                        <div class="grid grid-cols-4 gap-1.5 text-[10px] font-mono" id="filters-list">
                            <!-- Filters generated -->
                        </div>
                    </div>

                    <!-- Aspect Ratio -->
                    <div class="pt-4 border-t border-zinc-900">
                        <h4 class="text-xs font-mono uppercase tracking-wider text-neutral-400 mb-3">
                            Stage Dimension Aspect Ratio
                        </h4>
                        <div class="grid grid-cols-4 gap-1.5 text-[10px] font-mono" id="ratios-list">
                            <!-- Ratios generated -->
                        </div>
                    </div>
                </div>

                <!-- SECTION 3: FRAME PROFILE MATERIALS & MATTE -->
                <div id="content-frame" class="space-y-6 hidden">
                    <div>
                        <h3 class="text-xs font-mono uppercase tracking-[0.2em] text-neutral-400 flex items-center space-x-2">
                            <span class="text-[#cfac62]">⚿</span>
                            <span>L'alliage - Frame Profile Alloy</span>
                        </h3>
                        <p class="text-xs text-neutral-500 mt-1 font-serif-body italic">
                            Precious gold leaf foils, sandblasted palladium, and deep brushed bronzes.
                        </p>
                    </div>

                    <div class="space-y-2" id="materials-list">
                        <!-- Materials generated -->
                    </div>

                    <!-- Linen Matte Backboard -->
                    <div class="pt-4 border-t border-zinc-900">
                        <div class="flex justify-between items-center mb-3">
                            <h4 class="text-xs font-mono uppercase tracking-wider text-neutral-400">
                                Fine Linen Matte Tone
                            </h4>
                            <button id="btn-matte-toggle" onclick="toggleMatte()" class="text-[10px] font-mono text-[#cfac62] border border-[#cfac62]/30 px-1.5 py-0.5 rounded bg-[#cfac62]/5 hover:bg-[#cfac62]/10 transition-colors uppercase">
                                Visible
                            </button>
                        </div>
                        <div class="grid grid-cols-4 gap-2" id="mattes-list">
                            <!-- Mattes generated -->
                        </div>
                    </div>

                    <!-- Sizing Sliders -->
                    <div class="pt-4 border-t border-zinc-900 space-y-4">
                        <h4 class="text-xs font-mono uppercase tracking-wider text-neutral-400">
                            Bespoke Dimensional Profile
                        </h4>

                        <div>
                            <div class="flex justify-between text-[11px] font-mono text-neutral-400 mb-1">
                                <span>FRAME PROFILE WIDTH:</span>
                                <span id="label-width" class="text-neutral-200 font-medium">28 mm</span>
                            </div>
                            <input type="range" id="input-width" min="12" max="60" value="28" oninput="updateStateValue('width', parseInt(this.value))" class="w-full">
                        </div>

                        <div id="container-matte-slider">
                            <div class="flex justify-between text-[11px] font-mono text-neutral-400 mb-1">
                                <span>MATTE LINEN PADDING:</span>
                                <span id="label-matte" class="text-neutral-200 font-medium">40 mm</span>
                            </div>
                            <input type="range" id="input-matte" min="10" max="80" value="40" oninput="updateStateValue('matteSize', parseInt(this.value))" class="w-full">
                        </div>

                        <!-- Bevel depth molds -->
                        <div>
                            <h4 class="text-xs font-mono uppercase tracking-wider text-neutral-400 mt-2 mb-2">
                                Profile Mold Bevel Cut
                            </h4>
                            <div class="grid grid-cols-4 gap-1.5 text-[9px] font-mono" id="bevels-list">
                                <!-- Bevels generated -->
                            </div>
                        </div>
                    </div>
                </div>

                <!-- SECTION 4: ATMOSPHERE & LIGHTING -->
                <div id="content-lighting" class="space-y-6 hidden">
                    <div>
                        <h3 class="text-xs font-mono uppercase tracking-[0.2em] text-neutral-400 flex items-center space-x-2">
                            <span class="text-[#cfac62]">☼</span>
                            <span>Aura Ambiance & Glass Glare</span>
                        </h3>
                        <p class="text-xs text-neutral-500 mt-1 font-serif-body italic">
                            Adjust beam directions, wall highlights, and organic camera grain values.
                        </p>
                    </div>

                    <div class="space-y-2" id="lighting-list">
                        <!-- Lighting presets generated -->
                    </div>

                    <!-- Aura sliders -->
                    <div class="pt-4 border-t border-zinc-900 space-y-4">
                        <h4 class="text-xs font-mono uppercase tracking-wider text-neutral-400">
                            Backlight Fine Tuning
                        </h4>

                        <div>
                            <div class="flex justify-between text-[11px] font-mono text-neutral-400 mb-1">
                                <span>3D WALL DROP ELEVATION:</span>
                                <span id="label-shadow" class="text-neutral-200 font-medium">55 px</span>
                            </div>
                            <input type="range" id="input-shadow" min="15" max="100" value="55" oninput="updateStateValue('shadowDepth', parseInt(this.value))" class="w-full">
                        </div>

                        <div>
                            <div class="flex justify-between text-[11px] font-mono text-neutral-400 mb-1">
                                <span>BACKLIGHT AURA INTENSITY:</span>
                                <span id="label-backlight" class="text-neutral-200 font-medium">40 %</span>
                            </div>
                            <input type="range" id="input-backlight" min="0" max="100" value="40" oninput="updateStateValue('backlightIntensity', parseFloat(this.value)/100)" class="w-full">
                        </div>

                        <div>
                            <div class="flex justify-between text-[11px] font-mono text-neutral-400 mb-1">
                                <span>CAMERA NOISE OPACITY:</span>
                                <span id="label-grain" class="text-neutral-200 font-medium">30 %</span>
                            </div>
                            <input type="range" id="input-grain" min="0" max="100" value="30" oninput="updateStateValue('filmGrainIntensity', parseFloat(this.value)/100)" class="w-full">
                        </div>

                        <!-- Glare toggle -->
                        <div class="flex items-center justify-between pt-2">
                            <div>
                                <h5 class="text-xs text-neutral-200 font-mono">Glossy Gallery Glare</h5>
                                <p class="text-[10px] text-neutral-500 font-serif-body">Reflects dynamic spotlight trajectories depending on mouse vectors.</p>
                            </div>
                            <button id="btn-glare-toggle" onclick="toggleGlare()" class="relative w-11 h-6 rounded-full transition-colors flex items-center p-1 bg-[#cfac62]">
                                <span class="w-4 h-4 rounded-full bg-white shadow-md transform transition-transform translate-x-[20px]" id="glare-toggle-knob"></span>
                            </button>
                        </div>
                    </div>
                </div>

            </div>

            <!-- Sticky Pricing / Music soundtrack Synth Panel -->
            <div class="border-t border-zinc-900 bg-black/80 p-5 space-y-4">
                
                <!-- Web Audio Synthesizer Controls for Fiverr Video Recording -->
                <div class="bg-zinc-950/60 rounded border border-zinc-800 p-3 flex items-center justify-between">
                    <div>
                        <span class="text-[8px] font-mono text-amber-500/80 uppercase tracking-widest block">Cinematic Vibe soundtrack</span>
                        <span class="font-serif-lux text-xs text-neutral-200 tracking-wide">Analog Generative Synth</span>
                    </div>
                    <button id="btn-audio-synth" onclick="toggleAmbientSynthesizer()" class="bg-neutral-900 border border-zinc-700 font-mono text-[10px] text-[#cfac62] rounded px-3 py-1.5 hover:bg-zinc-800 hover:border-zinc-500 active:scale-95 transition-all uppercase flex items-center space-x-1.5">
                        <span id="audio-synth-status-led" class="w-1.5 h-1.5 bg-red-400 rounded-full"></span>
                        <span id="audio-synth-text">Play Soundtrack</span>
                    </button>
                </div>

                <div class="flex justify-between items-baseline">
                    <span class="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Bespoke Estimate</span>
                    <div>
                        <span class="font-serif-lux text-2xl tracking-wider text-[#cfac62]" id="pricing-price">$4,450</span>
                        <span class="text-[10px] font-mono text-zinc-500 ml-1">USD</span>
                    </div>
                </div>

                <div class="flex space-x-2">
                    <button onclick="simulateOrderButton()" class="flex-1 bg-gradient-to-r from-[#cfac62] to-[#ba9443] hover:from-[#edd49e] hover:to-[#cfac62] text-black font-semibold text-xs py-3 px-4 rounded transition-all tracking-[0.1em] uppercase flex items-center justify-center space-x-2">
                        <span>ORDER BESPOKE CAST</span>
                    </button>
                    <!-- Small instruction helper trigger -->
                    <button onclick="showInstructions()" class="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-neutral-300 px-3.5 rounded transition-all" title="Fiverr Presentation Tips">
                        ℹ
                    </button>
                </div>
                <p class="text-[9px] text-zinc-500 text-center font-mono">
                    ✦ Highly dynamic 3D elements, optimized for clean OBS/Screen-recording captures.
                </p>
            </div>

        </div>

        <!-- Right Stage Panel (The Floating Art Object display) -->
        <div id="stage-panel" onmousemove="calculate3DTilt(event)" onmouseenter="setHoverState(true)" onmouseleave="setHoverState(false)" class="flex-1 bg-[#0b0b0e] flex flex-col items-center justify-center p-6 lg:p-12 relative overflow-hidden perspective-container">
            
            <!-- Virtual Wallpaper Underlayer -->
            <div class="absolute inset-0 bg-zinc-950 opacity-40 pointer-events-none"></div>
            
            <!-- Museum Geometric Grid alignment background -->
            <div class="absolute inset-0 bg-[linear-gradient(to_right,rgba(207,172,98,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(207,172,98,0.01)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none"></div>

            <!-- Backlight aura reflection glow element -->
            <div id="backlight-aura" class="absolute transition-all duration-700 blur-[85px] pointer-events-none opacity-80 rounded-full" style="width: 55%; height: 55%; background: radial-gradient(circle, rgba(212,175,55,0.18) 0%, transparent 70%);"></div>

            <!-- Main Interactive Masterpiece Frame container -->
            <div class="relative flex items-center justify-center w-full max-w-2xl">
                
                <div id="frame-card" class="relative bg-[#0d0d0f] transition-all duration-500 rounded-sm flex flex-col items-center justify-center overflow-hidden" style="padding: 28px; box-shadow: 0px 18px 36px rgba(0,0,0,0.85);">
                    
                    <!-- Core alloy metallic layer dynamic color and gradients -->
                    <div id="material-metallic-layer" class="absolute inset-0 pointer-events-none opacity-95 transition-all duration-500" style="background: linear-gradient(135deg, #cfac62 0%, #edd49e 25%, #8f6c2c 50%, #edd49e 75%, #cfac62 100%);"></div>

                    <!-- Inner Bevel Mold level elements -->
                    <div id="inner-bevel-line" class="absolute pointer-events-none rounded-[1px] inset-[4px]" style="border: 1px solid rgba(255,255,255,0.08); box-shadow: inset 0 0 10px rgba(0,0,0,0.8), inset 0 0 4px rgba(0,0,0,0.9);"></div>
                    <div id="inner-bevel-step2" class="absolute pointer-events-none inset-[8px]" style="border: 2px solid rgba(0,0,0,0.5); box-shadow: 0 0 6px rgba(255,255,255,0.08);"></div>
                    <div id="inner-bevel-step3" class="absolute pointer-events-none inset-[12px] hidden" style="border: 2.5px solid rgba(0,0,0,0.45); box-shadow: 0 0 8px rgba(0,0,0,0.9);"></div>

                    <!-- Fine Linen Matte tone layer board -->
                    <div id="linen-matte-pad" class="transition-all duration-500 overflow-hidden flex items-center justify-center relative bg-neutral-900" style="padding: 40px; box-shadow: inset 0px 5px 25px rgba(0,0,0,0.9), 0px 1px 3px rgba(0,0,0,0.4);">
                        
                        <!-- Inner matte drop shadows simulating depth -->
                        <div id="matte-inner-bevel-shadow" class="absolute inset-0 pointer-events-none shadow-[inset_0_0_12px_rgba(0,0,0,0.85)]"></div>

                        <!-- Main artwork core -->
                        <div id="artwork-core-aspect" class="relative overflow-hidden transition-all duration-300 shadow-[2px_4px_16px_rgba(0,0,0,0.8)]" style="aspect-ratio: 4/3; width: 320px;">
                            
                            <!-- Master Image element -->
                            <img id="artwork-viewport-img" src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200" alt="Exhibition Art Frame" class="w-full h-full object-cover select-none brightness-95 opacity-95">

                            <!-- Granular noise over artwork -->
                            <div id="artwork-film-grain" class="custom-film-grain mix-blend-color-burn opacity-10"></div>

                            <!-- Reflections Glass Glare Overlay -->
                            <div id="glare-reflection" class="absolute inset-0 bg-gradient-to-tr from-transparent via-white/8 to-white/18 pointer-events-none mix-blend-overlay transition-all duration-300" style="transform: skewX(-20deg) translateX(0%) translateY(0%);"></div>

                            <!-- Curator Spotlight light shadow casting -->
                            <div id="artwork-spotlight-cast" class="absolute inset-0 pointer-events-none mix-blend-soft-light transition-all duration-700" style="background: radial-gradient(circle at 50% 10%, rgba(212,175,55,0.22) 0%, rgba(0,0,0,0) 70%);"></div>
                            
                            <!-- Inner image alignment bevel line -->
                            <div class="absolute inset-0 border border-black/50 pointer-events-none"></div>
                        </div>

                    </div>

                </div>

            </div>

            <!-- Under frame active spec summary panel -->
            <div class="mt-14 w-full max-w-sm text-center font-mono text-[10px] text-neutral-500 space-y-2 relative z-10 bg-black/45 backdrop-blur-sm p-4 rounded border border-zinc-900 shadow-xl">
                <div class="flex justify-between border-b border-zinc-900 pb-1.5">
                    <span>SELECTION TITRE:</span> 
                    <span id="hud-artwork-title" class="text-neutral-300 font-medium font-sans">Monolith Resonance I</span>
                </div>
                <div class="flex justify-between border-b border-zinc-900 pb-1.5">
                    <span>CREATOR ATELIER:</span> 
                    <span id="hud-artwork-artist" class="text-neutral-300 font-serif-body italic">Elena Rostova</span>
                </div>
                <div class="flex justify-between border-b border-zinc-900 pb-1.5">
                    <span>ALLOY FINISHING:</span> 
                    <span id="hud-material-name" class="text-[#cfac62] font-semibold">Gilded Gold</span>
                </div>
                <div class="flex justify-between">
                    <span>PROFILE STATS:</span> 
                    <span id="hud-frame-dimensions" class="text-neutral-300">800 x 600 mm</span>
                </div>
            </div>

            <!-- Dynamic Interactive HUD controls bottom right -->
            <div class="absolute bottom-4 right-4 text-[10px] font-mono text-zinc-600 space-y-1">
                <p id="hud-ambient-glow-percentage">LIGHT RATUATION: 84%</p>
                <p class="flex items-center space-x-1">
                    <span class="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping"></span>
                    <span>STANDALONE STAGE ACTIVE</span>
                </p>
            </div>

        </div>

    </main>

    <!-- Certificate of Authenticity Modal Overlay -->
    <div id="modal-certificate" class="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4 hidden">
        <div class="relative max-w-lg w-full bg-[#0d0d10] border border-[#cfac62]/40 rounded p-8 md:p-10 shadow-2xl text-center space-y-6">
            <div class="custom-film-grain opacity-20"></div>
            <div class="absolute top-4 right-4">
                <button onclick="hideCertificateModal()" class="text-neutral-400 hover:text-[#cfac62] font-mono text-xs p-2 uppercase">[ Close ]</button>
            </div>

            <div class="border border-[#cfac62]/20 p-6 space-y-6">
                <div class="flex justify-center mb-2">
                    <div class="h-14 w-14 bg-zinc-950 rounded border border-zinc-800 p-2 flex items-center justify-center text-[#cfac62]">
                        <svg class="w-full h-full" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect x="5" y="5" width="90" height="90" rx="4" stroke="currentColor" stroke-width="4"></rect>
                            <path d="M25 75V25H38L62 75V25H75" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"></path>
                        </svg>
                    </div>
                </div>

                <div class="space-y-1">
                    <h2 class="font-serif-lux text-xl tracking-[0.3em] text-[#cfac62]">NOIR FRAME</h2>
                    <p class="text-[9px] font-mono text-neutral-500 uppercase tracking-widest">Atelier de Prestige - Milan</p>
                </div>

                <div class="w-12 h-px bg-[#cfac62]/30 mx-auto my-3"></div>

                <h3 class="font-serif-lux text-lg tracking-wider text-neutral-200">Certificate of Authenticity</h3>
                
                <p class="text-xs text-neutral-400 font-serif-body leading-relaxed max-w-sm mx-auto">
                    This document verifies the registered bespoke casting configuration of <strong id="cert-art-title" class="text-neutral-200">Monolith Resonance I</strong>, framed in authentic raw <strong id="cert-mat-name" class="text-neutral-200">Gilded Gold</strong> with museum-grade glare reduction layers.
                </p>

                <div class="grid grid-cols-2 gap-4 text-left font-mono text-[9px] text-neutral-500 pt-4 border-t border-zinc-900/80 max-w-xs mx-auto">
                    <div>
                        <p>SPEC IDENTIFIER</p>
                        <p id="cert-spec-id" class="text-neutral-300">NF-2B8A2</p>
                    </div>
                    <div>
                        <p>PRECIOUS FACTOR</p>
                        <p id="cert-material-mult" class="text-[#cfac62]">x2.50 premium</p>
                    </div>
                    <div>
                        <p>LINEN BACKBOARD</p>
                        <p id="cert-matte-color" class="text-neutral-300">Soot charcoal</p>
                    </div>
                    <div>
                        <p>ESTIMATED TOTAL</p>
                        <p id="cert-total-price" class="text-neutral-300">$4,450 USD</p>
                    </div>
                </div>

                <div class="pt-6 flex justify-center">
                    <div class="flex items-center space-x-2 text-[10px] font-mono text-[#cfac62]/85 border border-[#cfac62]/35 px-4.5 py-1.5 rounded-full bg-[#cfac62]/5 uppercase tracking-widest">
                        <span>Certified Bespoke Asset</span>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Info Presentation Tips Modal Overlay -->
    <div id="modal-instructions" class="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4 hidden">
        <div class="relative max-w-md w-full bg-[#0c0c0f] border border-zinc-800 rounded p-6 shadow-2xl text-left space-y-4">
            <h3 class="font-serif-lux text-base text-[#cfac62] tracking-wider uppercase">Fiverr Gig Screen-Recording Tips</h3>
            <div class="text-xs text-zinc-300 space-y-3 font-mono leading-relaxed font-semibold">
                <p class="text-[#edd49e]">Record a dazzling, premium gig thumbnail or video using these steps:</p>
                <ol class="list-decimal pl-5 space-y-2 text-zinc-400">
                    <li><strong class="text-neutral-200">Play the Generative Synth</strong> by clicking <span class="text-[#cfac62]">Atelier soundtrack</span> before recording. The script synthesizes organic luxury background music completely on the fly in real-time, matching pristine high-end galleries. No royalty worries!</li>
                    <li><strong class="text-neutral-200">Move your cursor slowly</strong> across the right-side stage. The frame rotates smoothly in real-time with responsive 3D gloss reflections!</li>
                    <li><strong class="text-neutral-200">Demonstrate custom upload</strong>. Place one of your gig portfolio mockups into the frame inside the "Imagery" tab using file selector.</li>
                    <li><strong class="text-neutral-200">Toggle "Glass Glare" and filters</strong> Noir, Chiaroscuro or Gilt on/off to present realistic glass reflections and photographic drama.</li>
                    <li>Click <strong class="text-neutral-200">Order Bespoke Cast</strong> to show the premium wax-seal document overlay to clients.</li>
                </ol>
                <p class="text-[10px] text-zinc-500 pt-2 border-t border-zinc-900 font-normal">
                    ★ Press F11 in your browser to enter absolute Fullscreen mode, hide mouse indicators if preferred, and achieve a cinematic mock studio presentation format.
                </p>
            </div>
            <div class="pt-4 flex justify-end">
                <button onclick="hideInstructions()" class="bg-gradient-to-r from-[#cfac62] to-[#ba9443] text-black font-semibold text-xs py-2 px-5 rounded uppercase tracking-wider font-mono">
                    Close Guide
                </button>
            </div>
        </div>
    </div>

    <!-- Embedded vanilla JS data assets & application control engine -->
    <script>
        // Database arrays replicated exactly from production data.ts
        const CURATED_ARTWORKS = [
            { id: 'art-monolith', title: 'Monolith Resonance I', artist: 'Elena Rostova', year: '2024', url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200', category: 'Architectural' },
            { id: 'art-gold-fluid', title: 'Gilded Viscosity & Gravity', artist: 'Marcus Vance', year: '2025', url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200', category: 'Abstract' },
            { id: 'art-concrete-curves', title: 'Curvatures of Daylight', artist: 'Zaha K. Studio', year: '2023', url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1200', category: 'Architectural' },
            { id: 'art-ebony-tapestry', title: 'Chiaroscuro Nocturne', artist: 'Sarah Al-Mansoori', year: '2025', url: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&q=80&w=1200', category: 'Abstract' },
            { id: 'art-skystep', title: 'Anatomy of Steel and Air', artist: 'Kester Lim', year: '2024', url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200', category: 'Minimalist' },
            { id: 'art-sculpted-shadow', title: 'The Unspoken Dialogue', artist: 'Christophe Dupin', year: '2026', url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=1200', category: 'Portrait' }
        ];

        const FRAME_MATERIALS = [
            { id: 'mat-gilded-gold', name: 'Gilded Gold', color: '#D4AF37', borderGradient: \`linear-gradient(135deg, #cfac62 0%, #edd49e 25%, #8f6c2c 50%, #edd49e 75%, #cfac62 100%)\`, textureLabel: '3D Gold Leaf Foil Texture', costMultipliers: 2.5 },
            { id: 'mat-obsidian-onyx', name: 'Obsidian Noir', color: '#0A0A0C', borderGradient: \`linear-gradient(135deg, #222226 0%, #0d0d10 30%, #44444a 50%, #0d0d10 80%, #1c1c1f 100%)\`, textureLabel: 'High-Gloss Liquid Finish', costMultipliers: 1.8 },
            { id: 'mat-champagne-satin', name: 'Champagne Satin', color: '#E3D7C5', borderGradient: \`linear-gradient(135deg, #dfd7cc 0%, #baae9e 35%, #e6dfd5 60%, #a29686 100%)\`, textureLabel: 'Brushed Muted Alloy', costMultipliers: 1.5 },
            { id: 'mat-brushed-bronze', name: 'Industrial Bronze', color: '#6F4E37', borderGradient: \`linear-gradient(135deg, #7c5c43 0%, #513824 35%, #8f6d53 60%, #3e2817 100%)\`, textureLabel: 'Acid-Etched Copper Cast', costMultipliers: 1.4 },
            { id: 'mat-palladium', name: 'Palladium Haze', color: '#A0A0A5', borderGradient: \`linear-gradient(135deg, #d3d3d8 0%, #9ca0a6 35%, #e1e3e6 60%, #767a7f 100%)\`, textureLabel: 'Sandblasted Platinum Alloy', costMultipliers: 2.2 }
        ];

        const MATTE_COLORS = [
            { id: 'mat-charcoal', name: 'Soot charcoal', hex: '#16161a', className: 'bg-neutral-900 border-neutral-950' },
            { id: 'mat-crema', name: 'Linen Alabaster', hex: '#f5f4ef', className: 'bg-[#faf9f5] border-[#eae9e4]' },
            { id: 'mat-slate', name: 'Nordic Basalt', hex: '#2e3136', className: 'bg-slate-800 border-slate-900' },
            { id: 'mat-bordeaux', name: 'Imperial Bordeaux', hex: '#3b0d11', className: 'bg-[#3b0d11] border-[#29090b]' }
        ];

        const LIGHTING_PRESETS = [
            { id: 'light-spotlight', name: 'Golden Spotlight', glowColor: 'rgba(212, 175, 55, 0.12)', intensity: 0.8, angle: 'radial-gradient(circle at 50% 10%, rgba(212, 175, 55, 0.22) 0%, rgba(0,0,0,0) 70%)', description: 'A classic, warm overhead direct illumination.' },
            { id: 'light-director', name: 'Cinematic Shaft', glowColor: 'rgba(120, 160, 210, 0.1)', intensity: 0.9, angle: 'linear-gradient(135deg, rgba(255,255,255,0.18) 0%, rgba(0,0,0,0) 60%)', description: 'High-contrast directional side lighting mimicking a film set.' },
            { id: 'light-museum-soft', name: 'Museum Ambient Glow', glowColor: 'rgba(255, 255, 255, 0.05)', intensity: 0.4, angle: 'linear-gradient(to top, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)', description: 'Perfect, soft white indirect illumination.' },
            { id: 'light-eclipse', name: 'Soot Black Eclipse', glowColor: 'rgba(10, 10, 10, 0)', intensity: 0, angle: 'radial-gradient(circle at 50% 50%, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.95) 100%)', description: 'Total light absorption with high relief drop shadows.' }
        ];

        const NOIR_FRAME_PRESETS = [
            { id: 'preset-obsidian-director', name: 'Obsidian Director', description: 'A premium low-key look. Pure Obsidian Gloss matched with velvet-black charcoal matte and architectural composition.', materialId: 'mat-obsidian-onyx', matteColorId: 'mat-charcoal', width: 28, bevelDepth: 'bevel-2', matteSize: 42, lightingId: 'light-director', shadowDepth: 55, backlightIntensity: 0.4, filmGrainIntensity: 0.35, frameAspectRatio: '4:3', artworkId: 'art-monolith' },
            { id: 'preset-gilded-museum', name: 'The Gilded Museum', description: 'Classic masterpiece staging. Solid golden leaf trim pairing, wide alabaster linen padding, high spotlight contrast casting.', materialId: 'mat-gilded-gold', matteColorId: 'mat-crema', width: 38, bevelDepth: 'bevel-triple', matteSize: 64, lightingId: 'light-spotlight', shadowDepth: 75, backlightIntensity: 0.65, filmGrainIntensity: 0.15, frameAspectRatio: '1:1', artworkId: 'art-gold-fluid' },
            { id: 'preset-minimal-palladium', name: 'Palladium Horizon', description: 'Futuristic ultra-precision. Brushed palladium steel boundaries, thick basalt grey matte, and dark abstract gravity currents.', materialId: 'mat-palladium', matteColorId: 'mat-slate', width: 16, bevelDepth: 'flat', matteSize: 32, lightingId: 'light-museum-soft', shadowDepth: 35, backlightIntensity: 0.25, filmGrainIntensity: 0.2, frameAspectRatio: '16:9', artworkId: 'art-skystep' },
            { id: 'preset-imperial-wine', name: 'Imperial Reserve', description: 'High luxury contrast. Golden Leaf exterior matched with royal burgundy bordeaux matte and intimate high-contrast cinematic portrait.', materialId: 'mat-gilded-gold', matteColorId: 'mat-bordeaux', width: 32, bevelDepth: 'bevel-triple', matteSize: 52, lightingId: 'light-director', shadowDepth: 85, backlightIntensity: 0.5, filmGrainIntensity: 0.45, frameAspectRatio: '3:4', artworkId: 'art-sculpted-shadow' }
        ];

        // Central State Manager
        let state = {
            selectedArtworkIndex: 0,
            customUploadedUrl: null,
            customArtName: 'Custom Mockup',
            materialIndex: 0,
            width: 28,
            bevelDepth: 'bevel-2',
            matteSize: 40,
            matteColorIndex: 0,
            lightingIndex: 0,
            shadowDepth: 55,
            backlightIntensity: 0.4,
            filmGrainIntensity: 0.3,
            glareReduction: 0.4,
            frameAspectRatio: '4:3',
            glareVisible: true,
            matteVisible: true,
            selectedFilter: 'none',
            activePresetId: 'preset-obsidian-director'
        };

        // UI Tabs state
        let currentTab = 'presets';

        // 3D Tilt coordinates
        let mousePos = { x: 50, y: 50 };
        let isHovered = false;

        // Web Audio Synthesizer Node Tracker
        let synthActive = false;
        let audioCtx = null;
        let gainNode = null;
        let oscillators = [];
        let filterNode = null;
        let lfo = null;

        // Initial setup function
        window.addEventListener('DOMContentLoaded', () => {
            initializeDynamicUIPieces();
            renderApp();
            
            // Re-sync random specimen identifier code on reload
            document.getElementById('hud-exhibit-id').innerText = 'NF-PLAYBACK.' + Math.floor(Math.random() * 65535).toString(16).toUpperCase();
        });

        // Loop to generate selections in control tabs
        function initializeDynamicUIPieces() {
            // Curated Presets List
            const presetsDiv = document.getElementById('presets-list');
            presetsDiv.innerHTML = NOIR_FRAME_PRESETS.map((preset, index) => {
                return \`
                    <button onclick="applyPreset('\${preset.id}')" id="preset-\${preset.id}" class="group relative text-left p-4 rounded border border-zinc-900 bg-zinc-950 hover:border-zinc-700 transition-all duration-300">
                        <div class="flex justify-between items-center">
                            <span class="font-serif-lux text-sm tracking-wider text-neutral-200 group-hover:text-[#edd49e] transition-colors">
                                \${preset.name}
                            </span>
                            <span id="active-pbadge-\${preset.id}" class="hidden flex items-center space-x-1 text-[10px] font-mono text-[#cfac62]">
                                <span>✔ ACTIVE</span>
                            </span>
                        </div>
                        <p class="text-[11px] text-neutral-500 mt-1 font-serif-body leading-relaxed">
                            \${preset.description}
                        </p>
                        <div class="mt-3 pt-3 border-t border-zinc-900/40 flex items-center justify-between text-[9px] font-mono text-neutral-400">
                            <span>MATTE: \${preset.matteSize}mm</span>
                            <span>FRAME: \${preset.width}mm</span>
                            <span class="text-zinc-500 capitalize">\${preset.bevelDepth.replace('-', ' ')}</span>
                        </div>
                    </button>
\`;
            }).join('');

            // Curated Art Catalog Grid
            const artsDiv = document.getElementById('artwork-list');
            artsDiv.innerHTML = CURATED_ARTWORKS.map((art, index) => {
                return \`
                    <button onclick="selectArtwork(\${index})" class="group relative aspect-square rounded overflow-hidden border border-zinc-900 hover:border-zinc-700 text-left flex flex-col justify-end p-2 transition-all" id="btn-art-\${index}">
                        <img src="\${art.url}" alt="\${art.title}" class="absolute inset-0 w-full h-full object-cover opacity-65 group-hover:scale-105 transition-transform duration-500">
                        <div class="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
                        <div class="relative z-10 text-[9px] space-y-0.5 pointer-events-none">
                            <p class="text-neutral-500 font-mono text-[8px] uppercase tracking-wider">\${art.category}</p>
                            <p class="text-white font-medium truncate w-full">\${art.title}</p>
                            <p class="text-neutral-400 font-serif-body italic truncate w-full">\${art.artist}</p>
                        </div>
                    </button>
\`;
            }).join('');

            // Photo Filter selections
            const filtersDiv = document.getElementById('filters-list');
            const FILTER_MODES = [
                { id: 'none', label: 'Original' },
                { id: 'noir', label: 'Noir Black' },
                { id: 'chiaroscuro', label: 'Soot Contrast' },
                { id: 'gilt', label: 'Gilt Leaf' }
            ];
            filtersDiv.innerHTML = FILTER_MODES.map(f => {
                return \`
                    <button onclick="setFilter('\${f.id}')" id="btn-filter-\${f.id}" class="py-2.5 rounded border border-zinc-900 bg-zinc-950/40 text-neutral-500 hover:text-neutral-300 text-center transition-all capitalize">
                        \${f.label.split(' ')[0]}
                    </button>
\`;
            }).join('');

            // Ratios list
            const ratiosDiv = document.getElementById('ratios-list');
            const RATIOS = ['1:1', '4:3', '3:4', '16:9'];
            ratiosDiv.innerHTML = RATIOS.map(r => {
                return \`
                    <button onclick="setAspectRatio('\${r}')" id="btn-ratio-\${r.replace(':', '-')}" class="py-2.5 rounded border border-zinc-900 bg-zinc-950/40 text-neutral-500 hover:text-neutral-300 text-center transition-all">
                        \${r}
                    </button>
\`;
            }).join('');

            // Frame Materials selection listing
            const matsDiv = document.getElementById('materials-list');
            matsDiv.innerHTML = FRAME_MATERIALS.map((mat, index) => {
                return \`
                    <button onclick="selectMaterial(\${index})" id="btn-material-\${index}" class="w-full flex items-center justify-between p-3 rounded border border-zinc-900 bg-zinc-950 hover:border-zinc-800 transition-all">
                        <div class="flex items-center space-x-3 text-left">
                            <span class="w-4 h-4 rounded-full border border-white/20 shadow-inner flex-shrink-0" style="background: linear-gradient(135deg, \${mat.color} 0%, rgba(20,20,20,0.85) 100%)"></span>
                            <div>
                                <p class="text-xs font-serif-lux tracking-wider font-medium text-neutral-200">\${mat.name}</p>
                                <p class="text-[9px] text-neutral-500 font-mono">\${mat.textureLabel}</p>
                            </div>
                        </div>
                        <div class="text-right">
                            <span class="text-[9px] font-mono text-[#cfac62]">x\${mat.costMultipliers.toFixed(1)} MULT</span>
                        </div>
                    </button>
\`;
            }).join('');

            // Matte linen colors grid
            const mattesDiv = document.getElementById('mattes-list');
            mattesDiv.innerHTML = MATTE_COLORS.map((col, index) => {
                return \`
                    <button onclick="selectMatteColor(\${index})" id="btn-mattecol-\${index}" class="p-2 py-3 rounded border border-zinc-900 bg-zinc-950/40 hover:border-zinc-700 flex flex-col items-center justify-center transition-all">
                        <span class="w-4.5 h-4.5 rounded-sm border border-neutral-950 mb-1.5" style="background-color: \text-black \${col.hex}"></span>
                        <span class="text-[9px] font-mono text-neutral-400 text-center truncate w-full">\${col.name.split(' ')[0]}</span>
                    </button>
\`;
            }).join('');

            // Bevel depths profile configuration
            const bevelsDiv = document.getElementById('bevels-list');
            const BEVELS = [
                { id: 'flat', label: 'Flat Zero' },
                { id: 'bevel-1', label: 'Single Ch' },
                { id: 'bevel-2', label: 'Step Mold' },
                { id: 'bevel-triple', label: 'Triple Trim' }
            ];
            bevelsDiv.innerHTML = BEVELS.map(bev => {
                return \`
                    <button onclick="setBevelDepth('\${bev.id}')" id="btn-bevel-\${bev.id}" class="py-2 rounded border border-zinc-900 bg-[#070709] text-center transition-all hover:text-neutral-300">
                        \${bev.label}
                    </button>
\`;
            }).join('');

            // Atmospheric light presets listing
            const lightDiv = document.getElementById('lighting-list');
            lightDiv.innerHTML = LIGHTING_PRESETS.map((light, index) => {
                return \`
                    <button onclick="selectLightingPreset(\${index})" id="btn-light-\${index}" class="w-full text-left p-3.5 rounded border border-zinc-900 bg-zinc-950 hover:border-zinc-800 transition-all">
                        <p class="text-xs font-semibold text-neutral-200 flex items-center space-x-2">
                            <span class="w-2.5 h-2.5 rounded-full" style="background-color: \${light.glowColor.includes('rgba') ? 'orange': 'white'}"></span>
                            <span>\${light.name}</span>
                        </p>
                        <p class="text-[10px] text-neutral-500 mt-1 font-serif-body leading-relaxed">\${light.description}</p>
                    </button>
\`;
            }).join('');
        }

        // Active Preset Applicator
        function applyPreset(presetId) {
            const p = NOIR_FRAME_PRESETS.find(x => x.id === presetId);
            if (!p) return;

            const artIdx = CURATED_ARTWORKS.findIndex(a => a.id === p.artworkId);
            const matIdx = FRAME_MATERIALS.findIndex(m => m.id === p.materialId);
            const matteColIdx = MATTE_COLORS.findIndex(c => c.id === p.matteColorId);
            const lightIdx = LIGHTING_PRESETS.findIndex(l => l.id === p.lightingId);

            state.selectedArtworkIndex = artIdx >= 0 ? artIdx : 0;
            state.customUploadedUrl = null;
            state.materialIndex = matIdx >= 0 ? matIdx : 0;
            state.width = p.width;
            state.bevelDepth = p.bevelDepth;
            state.matteSize = p.matteSize;
            state.matteColorIndex = matteColIdx >= 0 ? matteColIdx : 0;
            state.lightingIndex = lightIdx >= 0 ? lightIdx : 0;
            state.shadowDepth = p.shadowDepth;
            state.backlightIntensity = p.backlightIntensity;
            state.filmGrainIntensity = p.filmGrainIntensity;
            state.frameAspectRatio = p.frameAspectRatio;
            state.glareVisible = true;
            state.matteVisible = true;
            state.activePresetId = presetId;

            // Sync input sliders values
            document.getElementById('input-width').value = state.width;
            document.getElementById('input-matte').value = state.matteSize;
            document.getElementById('input-shadow').value = state.shadowDepth;
            document.getElementById('input-backlight').value = state.backlightIntensity * 100;
            document.getElementById('input-grain').value = state.filmGrainIntensity * 100;

            renderApp();
        }

        // Handle Manually editing coordinates & sliders
        function updateStateValue(prop, val) {
            state[prop] = val;
            
            // Sync labels
            if (prop === 'width') document.getElementById('label-width').innerText = val + ' mm';
            if (prop === 'matteSize') document.getElementById('label-matte').innerText = val + ' mm';
            if (prop === 'shadowDepth') document.getElementById('label-shadow').innerText = val + ' px';
            if (prop === 'backlightIntensity') document.getElementById('label-backlight').innerText = Math.round(val * 100) + ' %';
            if (prop === 'filmGrainIntensity') document.getElementById('label-grain').innerText = Math.round(val * 100) + ' %';

            // Break active preset indicator
            state.activePresetId = '';
            renderApp();
        }

        // Action Tab switcher
        function switchTab(tabId) {
            currentTab = tabId;
            const tabs = ['presets', 'artwork', 'frame', 'lighting'];
            tabs.forEach(t => {
                const btn = document.getElementById('tab-' + t);
                const block = document.getElementById('content-' + t);
                if (t === tabId) {
                    btn.className = 'flex-1 py-4 text-center border-b-2 transition-all border-[#cfac62] text-neutral-100 bg-neutral-900/40';
                    block.classList.remove('hidden');
                } else {
                    btn.className = 'flex-1 py-4 text-center border-b-2 transition-all border-transparent text-neutral-500 hover:text-neutral-300';
                    block.classList.add('hidden');
                }
            });
        }

        // Direct Item Selections
        function selectArtwork(idx) {
            state.selectedArtworkIndex = idx;
            state.customUploadedUrl = null;
            state.activePresetId = '';
            renderApp();
        }

        function selectMaterial(idx) {
            state.materialIndex = idx;
            state.activePresetId = '';
            renderApp();
        }

        function selectMatteColor(idx) {
            state.matteColorIndex = idx;
            state.activePresetId = '';
            renderApp();
        }

        function selectLightingPreset(idx) {
            state.lightingIndex = idx;
            state.activePresetId = '';
            renderApp();
        }

        // Frame profile bevel depth setter
        function setBevelDepth(id) {
            state.bevelDepth = id;
            state.activePresetId = '';
            renderApp();
        }

        function setFilter(id) {
            state.selectedFilter = id;
            renderApp();
        }

        function setAspectRatio(ratio) {
            state.frameAspectRatio = ratio;
            state.activePresetId = '';
            renderApp();
        }

        function toggleMatte() {
            state.matteVisible = !state.matteVisible;
            
            const btn = document.getElementById('btn-matte-toggle');
            const sliderContainer = document.getElementById('container-matte-slider');
            
            if (state.matteVisible) {
                btn.className = 'text-[10px] font-mono text-[#cfac62] border border-[#cfac62]/30 px-1.5 py-0.5 rounded bg-[#cfac62]/5 hover:bg-[#cfac62]/10 transition-colors uppercase';
                btn.innerText = 'Visible';
                sliderContainer.style.opacity = '1';
                sliderContainer.style.pointerEvents = 'auto';
            } else {
                btn.className = 'text-[10px] font-mono text-zinc-500 border border-zinc-800 px-1.5 py-0.5 rounded bg-zinc-950 hover:text-zinc-400 transition-colors uppercase';
                btn.innerText = 'Hidden';
                sliderContainer.style.opacity = '0.35';
                sliderContainer.style.pointerEvents = 'none';
            }
            renderApp();
        }

        function toggleGlare() {
            state.glareVisible = !state.glareVisible;
            const toggle = document.getElementById('btn-glare-toggle');
            const knob = document.getElementById('glare-toggle-knob');
            
            if (state.glareVisible) {
                toggle.className = 'relative w-11 h-6 rounded-full transition-colors flex items-center p-1 bg-[#cfac62]';
                knob.className = 'w-4 h-4 rounded-full bg-white shadow-md transform transition-transform translate-x-[20px]';
            } else {
                toggle.className = 'relative w-11 h-6 rounded-full transition-colors flex items-center p-1 bg-zinc-800';
                knob.className = 'w-4 h-4 rounded-full bg-white shadow-md transform transition-transform translate-x-0';
            }
            renderApp();
        }

        // Custom base64 local image file parser
        function handleFileUpload(e) {
            const files = e.target.files;
            if (files && files[0]) {
                const reader = new FileReader();
                reader.onload = function(evt) {
                    state.customUploadedUrl = evt.target.result;
                    state.customArtName = files[0].name.replace(/\\.[^/.]+$/, "");
                    state.activePresetId = '';
                    renderApp();
                };
                reader.readAsDataURL(files[0]);
            }
        }

        // Calculate pricing
        function getComputedPrice() {
            const rawArea = 1000 + (state.width * 14) + (state.matteSize * 8);
            const mult = FRAME_MATERIALS[state.materialIndex].costMultipliers;
            return Math.round(rawArea * mult);
        }

        // Master Frame Render Loop
        function renderApp() {
            // Selected Models
            const artwork = CURATED_ARTWORKS[state.selectedArtworkIndex];
            const material = FRAME_MATERIALS[state.materialIndex];
            const matteColor = MATTE_COLORS[state.matteColorIndex];
            const lighting = LIGHTING_PRESETS[state.lightingIndex];

            // 1) Update pricing label
            const computedPrice = getComputedPrice();
            document.getElementById('pricing-price').innerText = '$' + computedPrice.toLocaleString();

            // 2) Sync and update highlighting styles on Lists
            // Presets
            NOIR_FRAME_PRESETS.forEach(p => {
                const block = document.getElementById('preset-' + p.id);
                const badge = document.getElementById('active-pbadge-' + p.id);
                if (state.activePresetId === p.id) {
                    block.className = 'group relative text-left p-4 rounded border border-[#cfac62] bg-neutral-900/30 shadow-[0_0_12px_rgba(207,172,98,0.1)] transition-all duration-300';
                    badge.classList.remove('hidden');
                } else {
                    block.className = 'group relative text-left p-4 rounded border border-zinc-900 bg-zinc-950 hover:border-zinc-700 transition-all duration-300';
                    badge.classList.add('hidden');
                }
            });

            // Art Catalog
            CURATED_ARTWORKS.forEach((a, index) => {
                const btn = document.getElementById('btn-art-' + index);
                if (state.selectedArtworkIndex === index && !state.customUploadedUrl) {
                    btn.className = 'group relative aspect-square rounded overflow-hidden border border-[#cfac62] ring-1 ring-[#cfac62]/35 text-left flex flex-col justify-end p-2 transition-all';
                } else {
                    btn.className = 'group relative aspect-square rounded overflow-hidden border border-zinc-900 hover:border-zinc-700 text-left flex flex-col justify-end p-2 transition-all';
                }
            });

            // Photographic Filter
            ['none', 'noir', 'chiaroscuro', 'gilt'].forEach(f => {
                const btn = document.getElementById('btn-filter-' + f);
                if (state.selectedFilter === f) {
                    btn.className = 'py-2.5 rounded border border-[#cfac62] bg-zinc-900 text-white text-center transition-all capitalize font-medium';
                } else {
                    btn.className = 'py-2.5 rounded border border-zinc-900 bg-zinc-950/40 text-neutral-500 hover:text-neutral-300 text-center transition-all capitalize';
                }
            });

            // Ratio buttons highlight
            ['1-1', '4-3', '3-4', '16-9'].forEach(r => {
                const formatted = r.replace('-', ':');
                const btn = document.getElementById('btn-ratio-' + r);
                if (state.frameAspectRatio === formatted) {
                    btn.className = 'py-2.5 rounded border border-[#cfac62] bg-zinc-900 text-white text-center transition-all font-medium';
                } else {
                    btn.className = 'py-2.5 rounded border border-zinc-900 bg-zinc-950/40 text-neutral-500 hover:text-neutral-300 text-center transition-all';
                }
            });

            // Preciosity Alloy Highlight Listing
            FRAME_MATERIALS.forEach((m, index) => {
                const btn = document.getElementById('btn-material-' + index);
                if (state.materialIndex === index) {
                    btn.className = 'w-full flex items-center justify-between p-3 rounded border border-[#cfac62] bg-neutral-900/30 shadow-[0_0_8px_rgba(207,172,98,0.06)] transition-all';
                } else {
                    btn.className = 'w-full flex items-center justify-between p-3 rounded border border-zinc-900 bg-zinc-950 hover:border-zinc-800 transition-all';
                }
            });

            // Linen Matte Tones Lists Highlights
            MATTE_COLORS.forEach((m, index) => {
                const btn = document.getElementById('btn-mattecol-' + index);
                if (!state.matteVisible) {
                    btn.className = 'p-2 py-3 rounded border border-zinc-900 bg-zinc-950/20 opacity-30 cursor-not-allowed flex flex-col items-center justify-center transition-all';
                } else if (state.matteColorIndex === index) {
                    btn.className = 'p-2 py-3 rounded border border-[#cfac62] bg-neutral-900/35 flex flex-col items-center justify-center transition-all';
                } else {
                    btn.className = 'p-2 py-3 rounded border border-zinc-900 bg-zinc-950/40 hover:border-zinc-700 flex flex-col items-center justify-center transition-all';
                }
            });

            // Bevel mold highlights
            ['flat', 'bevel-1', 'bevel-2', 'bevel-triple'].forEach(b => {
                const btn = document.getElementById('btn-bevel-' + b);
                if (state.bevelDepth === b) {
                    btn.className = 'py-2 rounded border border-[#cfac62] bg-neutral-900 text-white text-center transition-all font-medium';
                } else {
                    btn.className = 'py-2 rounded border border-zinc-900 bg-[#070709] text-center transition-all hover:text-neutral-300 text-neutral-500';
                }
            });

            // Light presets Highlights
            LIGHTING_PRESETS.forEach((l, index) => {
                const btn = document.getElementById('btn-light-' + index);
                if (state.lightingIndex === index) {
                    btn.className = 'w-full text-left p-3.5 rounded border border-[#cfac62] bg-neutral-900/40 shadow-[0_0_8px_rgba(207,172,98,0.05)] transition-all';
                } else {
                    btn.className = 'w-full text-left p-3.5 rounded border border-zinc-900 bg-zinc-950 hover:border-zinc-800 transition-all';
                }
            });

            // 3) Synchronize the physical 3D Frame element properties in live canvas
            const frameCard = document.getElementById('frame-card');
            
            // Apply frame width padding, shadows, bevel classes
            frameCard.style.padding = state.width + 'px';
            frameCard.style.boxShadow = \`
                0px \${state.shadowDepth / 3}px \${state.shadowDepth / 1.5}px rgba(0, 0, 0, 0.85),
                0px \${state.shadowDepth / 1.2}px \${state.shadowDepth * 1.5}px rgba(0, 0, 0, 0.45),
                0px 0px 40px \${lighting.glowColor}
\`;

            // Backlight glow aura calculations
            const backlightAura = document.getElementById('backlight-aura');
            backlightAura.style.background = \`radial-gradient(circle, \${lighting.glowColor} 0%, transparent 70%)\`;
            backlightAura.style.opacity = state.backlightIntensity * 1.5;
            backlightAura.style.transform = \`scale(\${1 + state.backlightIntensity * 0.3})\`;
            if (state.frameAspectRatio === '16:9') {
                backlightAura.style.width = '70%';
                backlightAura.style.height = '50%';
            } else {
                backlightAura.style.width = '55%';
                backlightAura.style.height = '55%';
            }

            // Global noise
            const noise = document.getElementById('global-film-grain');
            noise.style.opacity = state.filmGrainIntensity * 0.4;

            // Frame metallic layer gradient fill
            const metallicLayer = document.getElementById('material-metallic-layer');
            metallicLayer.style.background = material.borderGradient;

            // Bevel layers lines depth hidden toggles
            const bevStep2 = document.getElementById('inner-bevel-step2');
            const bevStep3 = document.getElementById('inner-bevel-step3');

            if (state.bevelDepth === 'flat') {
                bevStep2.classList.add('hidden');
                bevStep3.classList.add('hidden');
            } else if (state.bevelDepth === 'bevel-1') {
                bevStep2.classList.add('hidden');
                bevStep3.classList.add('hidden');
            } else if (state.bevelDepth === 'bevel-2') {
                bevStep2.classList.remove('hidden');
                bevStep3.classList.add('hidden');
            } else if (state.bevelDepth === 'bevel-triple') {
                bevStep2.classList.remove('hidden');
                bevStep3.classList.remove('hidden');
            }

            // Matte linen padding board
            const linenMatte = document.getElementById('linen-matte-pad');
            if (state.matteVisible) {
                // Remove all color classes
                linenMatte.className = \`transition-all duration-500 overflow-hidden flex items-center justify-center relative \${matteColor.className}\`;
                linenMatte.style.padding = state.matteSize + 'px';
                document.getElementById('matte-inner-bevel-shadow').classList.remove('hidden');
            } else {
                linenMatte.className = 'transition-all duration-500 overflow-hidden flex items-center justify-center relative bg-black';
                linenMatte.style.padding = '0px';
                document.getElementById('matte-inner-bevel-shadow').classList.add('hidden');
            }

            // Image Art Viewport and dimensions
            const img = document.getElementById('artwork-viewport-img');
            img.src = state.customUploadedUrl || artwork.url;
            
            // Adjust aspect ratio representation box
            const aspectWrapper = document.getElementById('artwork-core-aspect');
            if (state.frameAspectRatio === '1:1') aspectWrapper.style.aspectRatio = '1/1';
            else if (state.frameAspectRatio === '4:3') aspectWrapper.style.aspectRatio = '4/3';
            else if (state.frameAspectRatio === '3:4') aspectWrapper.style.aspectRatio = '3/4';
            else if (state.frameAspectRatio === '16:9') aspectWrapper.style.aspectRatio = '16/9';
            
            // Image photographic filter styling
            let filterString = 'none';
            if (state.selectedFilter === 'noir') filterString = 'grayscale(100%) contrast(125%) brightness(95%)';
            else if (state.selectedFilter === 'chiaroscuro') filterString = 'contrast(150%) brightness(85%) sepia(20%)';
            else if (state.selectedFilter === 'gilt') filterString = 'sepia(35%) contrast(110%) hue-rotate(5deg) saturate(135%)';
            img.style.filter = filterString;

            // Artwork specular reflection glare overlay
            const glareNode = document.getElementById('glare-reflection');
            if (state.glareVisible) {
                glareNode.classList.remove('hidden');
                glareNode.style.opacity = 1 - state.glareReduction;
            } else {
                glareNode.classList.add('hidden');
            }

            // Focus atmospheric lighting gradients on artwork
            const spotlightCast = document.getElementById('artwork-spotlight-cast');
            spotlightCast.style.background = lighting.angle;

            // 4) Under-Frame HUD specs table update
            document.getElementById('hud-artwork-title').innerText = state.customUploadedUrl ? state.customArtName : artwork.title;
            document.getElementById('hud-artwork-artist').innerText = state.customUploadedUrl ? 'User Local Render Space' : artwork.artist;
            document.getElementById('hud-material-name').innerText = material.name;
            
            const dimensionsLabel = state.frameAspectRatio === '1:1' ? '600 x 600 mm' : 
                                    state.frameAspectRatio === '4:3' ? '800 x 600 mm' : 
                                    state.frameAspectRatio === '3:4' ? '600 x 800 mm' : '1060 x 600 mm';
            document.getElementById('hud-frame-dimensions').innerText = dimensionsLabel;
            
            document.getElementById('hud-ambient-glow-percentage').innerText = 'LIGHT RATUATION: ' + Math.round(lighting.intensity * 100) + '%';
        }

        // 3D Canvas mouse tilt logic
        function calculate3DTilt(e) {
            if (!isHovered) return;
            const panel = document.getElementById('stage-panel');
            const rect = panel.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;

            mousePos = { x, y };

            // Rotate 3D card slightly
            const frameCard = document.getElementById('frame-card');
            const rotateX = (y - 50) * -0.06;
            const rotateY = (x - 50) * 0.06;
            
            frameCard.style.transform = \`rotateX(\${rotateX}deg) rotateY(\${rotateY}deg)\`;

            // Glare dynamic skew and translate coordinates
            if (state.glareVisible) {
                const glare = document.getElementById('glare-reflection');
                const transX = (x - 50) * 0.8;
                const transY = (y - 50) * 0.6;
                glare.style.transform = \`skewX(-20deg) translateX(\${transX}%) translateY(\${transY}%)\`;
            }
        }

        // Mouse exit resets alignment
        function setHoverState(bool) {
            isHovered = bool;
            if (!bool) {
                // Restore frame alignment
                const card = document.getElementById('frame-card');
                card.style.transform = 'rotateX(0deg) rotateY(0deg)';
                const glare = document.getElementById('glare-reflection');
                glare.style.transform = 'skewX(-20deg) translateX(0%) translateY(0%)';
            }
        }

        // Certificate modal triggers
        function simulateOrderButton() {
            // Update certificate values first
            const artwork = CURATED_ARTWORKS[state.selectedArtworkIndex];
            const material = FRAME_MATERIALS[state.materialIndex];
            const matte = MATTE_COLORS[state.matteColorIndex];

            document.getElementById('cert-art-title').innerText = state.customUploadedUrl ? state.customArtName : artwork.title;
            document.getElementById('cert-mat-name').innerText = material.name;
            document.getElementById('cert-material-mult').innerText = 'x' + material.costMultipliers.toFixed(2) + ' premium';
            document.getElementById('cert-matte-color').innerText = state.matteVisible ? matte.name : 'No Linen Matte padding';
            document.getElementById('cert-total-price').innerText = '$' + getComputedPrice().toLocaleString() + ' USD';
            document.getElementById('cert-spec-id').innerText = 'NF-' + (state.width * 111).toString(16).toUpperCase();

            // Display overlay
            document.getElementById('modal-certificate').classList.remove('hidden');
        }

        function hideCertificateModal() {
            document.getElementById('modal-certificate').classList.add('hidden');
        }

        function showInstructions() {
            document.getElementById('modal-instructions').classList.remove('hidden');
        }

        function hideInstructions() {
            document.getElementById('modal-instructions').classList.add('hidden');
        }

        // Web Audio Generative luxury atmospheric music engine
        function toggleAmbientSynthesizer() {
            if (synthActive) {
                // Stop synth
                stopAmbientSynthesizerElements();
            } else {
                // Start synth
                startAmbientSynthesizerElements();
            }
        }

        function startAmbientSynthesizerElements() {
            try {
                const AudioContext = window.AudioContext || window.webkitAudioContext;
                if (!audioCtx) {
                    audioCtx = new AudioContext();
                }
                
                if (audioCtx.state === 'suspended') {
                    audioCtx.resume();
                }

                // Master volume
                gainNode = audioCtx.createGain();
                gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
                gainNode.gain.linearRampToValueAtTime(0.3, audioCtx.currentTime + 2.0); // Slow fade-in

                // Safe low pass gallery filter
                filterNode = audioCtx.createBiquadFilter();
                filterNode.type = 'lowpass';
                filterNode.Q.setValueAtTime(1.0, audioCtx.currentTime);
                filterNode.frequency.setValueAtTime(380, audioCtx.currentTime);

                // Setup deep ambient frequencies chord triad: Cmaj9: C2 (65.4), G2 (98.0), B2 (123.47), D3 (146.83), E3 (164.81)
                const freqs = [65.41, 130.81, 196.00, 246.94, 293.66, 329.63];
                
                freqs.forEach((freq, idx) => {
                    const osc = audioCtx.createOscillator();
                    const oscGain = audioCtx.createGain();
                    
                    osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
                    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
                    
                    // Detune slightly for high-end organic analog tape chorus detuning
                    osc.detune.setValueAtTime((Math.random() - 0.5) * 12, audioCtx.currentTime);

                    // Oscillating luxury volume sweeping vectors
                    oscGain.gain.setValueAtTime(0.02, audioCtx.currentTime);
                    
                    osc.connect(oscGain);
                    oscGain.connect(filterNode);
                    oscillators.push({ osc, oscGain, targetFreq: freq });
                    osc.start();
                });

                // LFO frequency filters sweeping to make it sound incredibly high fidelity and cinematic
                lfo = audioCtx.createOscillator();
                const lfoGain = audioCtx.createGain();
                lfo.frequency.setValueAtTime(0.12, audioCtx.currentTime); // very slow sweeps
                lfoGain.gain.setValueAtTime(140, audioCtx.currentTime); // Sweep filter frequency range

                lfo.connect(lfoGain);
                lfoGain.connect(filterNode.frequency);
                lfo.start();

                filterNode.connect(gainNode);
                gainNode.connect(audioCtx.destination);
                
                synthActive = true;
                
                // Update UI indicators
                document.getElementById('audio-synth-status-led').className = 'w-1.5 h-1.5 bg-green-500 rounded-full shadow-[0_0_8px_#10b981] animate-pulse';
                document.getElementById('audio-synth-text').innerText = 'Stop soundtrack';
                
                // Add slow frequency modulation timer intervals for changing atmospheric environments
                ambientChordShiftProgression();

            } catch(e) {
                console.warn('Audio Context block occurred: ', e);
            }
        }

        function stopAmbientSynthesizerElements() {
            if (gainNode) {
                try {
                    gainNode.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.8); // Smooth release
                    setTimeout(() => {
                        oscillators.forEach(item => {
                            try { item.osc.stop(); } catch(err){}
                        });
                        if (lfo) {
                            try { lfo.stop(); } catch(err){}
                        }
                        oscillators = [];
                        lfo = null;
                        synthActive = false;
                        
                        // Update UI
                        document.getElementById('audio-synth-status-led').className = 'w-1.5 h-1.5 bg-red-400 rounded-full';
                        document.getElementById('audio-synth-text').innerText = 'Play soundtrack';
                    }, 900);
                } catch(e) {}
            }
        }

        // Slowly transitions chord freqs periodically to trigger luxury emotional responses
        let chordIntervalId = null;
        function ambientChordShiftProgression() {
            if (chordIntervalId) clearInterval(chordIntervalId);
            
            // Progression profiles: Cmaj9 -> Fmaj9 -> Amin11 -> G6/11
            const chords = [
                [65.41, 130.81, 196.00, 246.94, 293.66, 329.63], // Cmaj9
                [87.31, 174.61, 220.00, 261.63, 349.23, 392.00], // Fmaj9
                [55.00, 110.00, 164.81, 220.00, 293.66, 349.23], // Amin11
                [98.00, 196.00, 246.94, 293.66, 392.00, 440.00]  // G6/11
            ];
            
            let chordIdx = 0;
            chordIntervalId = setInterval(() => {
                if (!synthActive || oscillators.length === 0) {
                    clearInterval(chordIntervalId);
                    return;
                }
                
                chordIdx = (chordIdx + 1) % chords.length;
                const nextChord = chords[chordIdx];
                
                // Smooth glide transitions between frequencies (Portamento effects)
                oscillators.forEach((oscObj, idx) => {
                    if (nextChord[idx]) {
                        oscObj.osc.frequency.exponentialRampToValueAtTime(nextChord[idx], audioCtx.currentTime + 4.5); // 4.5 second smooth glaze progression
                    }
                });
            }, 10000); // Shift chords every 10 seconds
        }
    </script>
</body>
</html>`;
}
