/**
 * Complete end-to-end visual production pipeline stages for Luxury Jewelry Campaign (/work/3),
 * flowing from Blender 4.0 diamond & velvet case modeling through macro gold/gem look-dev,
 * 16:9 4K motion synthesis, DaVinci Resolve sparkle grading, and 92 BPM orchestral mastering.
 */
export const jewelryPipelineStages = [
  {
    id: 'blender-3d',
    step: '01',
    shortLabel: 'Blender 3D',
    phaseTag: 'PHASE 01 // 3D JEWELRY CAD & FLUID RIPPLE MESH',
    title: 'Diamond Necklace, Drop Earrings & Velvet Case in Blender',
    tool: 'Blender 4.0 · Cycles GPU Compute',
    fileRef: 'Elysian_Jewelry_Initial.blend',
    image: '/pipeline/jewelry-01-blender.jpg',
    imageAspect: 'landscape',
    accent: 'cyan',
    summary:
      'Production begins in Blender 4.0 by assembling the multi-link floral Diamond_Necklace, matching Drop_Earrings, chamfered Velvet_Box showcase case, and concentric Water_Ripple displacement mesh—captured by Macro_Cam under Key_Rim_Light at 1024 Cycles samples (1920x1080 @ 60fps).',
    specs: [
      { label: 'Hero CAD', value: 'Diamond_Necklace · Drop_Earrings · Velvet_Box' },
      { label: 'Asset Library', value: 'Necklace.blend · DiamondCut.blend · RippleMesh' },
      { label: 'Render Target', value: 'Cycles GPU · 1920x1080 @ 60fps' },
    ],
    subSteps: [
      {
        code: '01.A',
        title: 'Pavé Setting & 57-Facet Brilliant Cut Geometry',
        detail: 'Distributing precision round-cut DiamondCut stones along curved 18K gold filigree links.',
      },
      {
        code: '01.B',
        title: 'Concentric Water_Ripple Subdivision Plane',
        detail: 'Sculpting subtle fluid wave rings radiating around the chamfered velvet jewelry box.',
      },
      {
        code: '01.C',
        title: 'Luxury_HDRI Studio Reflections & Macro_Cam',
        detail: 'Positioning tight specular strip-lights to fire crisp rainbow caustics across every facet.',
      },
    ],
  },
  {
    id: 'decoration-lookdev',
    step: '02',
    shortLabel: 'Decorate & Look-Dev',
    phaseTag: 'PHASE 02 // 18K GOLD SHADING & DIAMOND DISPERSION',
    title: 'Macro Prong Craftsmanship, Gold Anisotropy & Gem Fire',
    tool: 'Cycles Dispersion Shaders · Macro Look-Dev',
    fileRef: 'Elysian_MacroGem_LookDev.exr',
    image: '/pipeline/jewelry-01b-decoration.jpg',
    imageAspect: 'landscape',
    accent: 'purple',
    summary:
      'Raw CAD geometry is dressed with polished 18K yellow gold micro-roughness, refractive IOR 2.417 diamond dispersion shaders, dark slate mineral surface texture, and razor-thin macro depth-of-field so every solitaire and pavé cluster shimmers with authentic fire.',
    specs: [
      { label: 'Gem Optics', value: 'Refractive Diamond IOR 2.417 + Dispersion' },
      { label: 'Metal Shader', value: 'Polished 18K Gold Anisotropic Specular' },
      { label: 'Macro Focus', value: 'f/2.8 Shallow DoF Prong Detail' },
    ],
    subSteps: [
      {
        code: '02.A',
        title: 'Specular Fire & Chromatic Dispersion Tuning',
        detail: 'Dialing subtle prism bounce inside individual crown facets without blowing out highlights.',
      },
      {
        code: '02.B',
        title: 'Hero Styleframe Curation Across 5 Key Scenes',
        detail: 'Locking red-carpet coupe arrival, car exit, macro facets, water ripples, and velvet finale stills.',
      },
    ],
  },
  {
    id: 'image-to-video',
    step: '03',
    shortLabel: 'Img-to-Video AI',
    phaseTag: 'PHASE 03 // 16:9 4K MACRO ORBIT & FLUID MOTION',
    title: '4K Widescreen Motion Synthesis & Dark Water Ripples',
    tool: 'VidioAI · Image to Video Studio (16:9 4K)',
    fileRef: 'elysian_jewelry_4k.mp4',
    image: '/pipeline/jewelry-02-img2video.jpg',
    imageAspect: 'landscape',
    accent: 'violet',
    summary:
      'Curated luxury plates (crimson velvet case and black-water necklace) feed into our 16:9 4K Image-to-Video engine with Macro Orbit motion (Strength 75%)—animating hypnotic liquid glints across dark water, red-carpet paparazzi flashbursts, and seamless golden splash crowns.',
    specs: [
      { label: 'Target Format', value: '16:9 Widescreen · 4K · 5s Sequences' },
      { label: 'Camera & Strength', value: 'Macro Orbit · Motion Strength 75%' },
      { label: 'Keyframe Progression', value: 'Arrival → Star → Macro → Water → Case' },
    ],
    subSteps: [
      {
        code: '03.A',
        title: 'Red-Carpet Paparazzi & Car Door Continuity',
        detail: 'Synchronizing camera flash reflections across the black coupe paintwork and necklace links.',
      },
      {
        code: '03.B',
        title: 'Slow-Motion Splash Ring & Velvet Box Reveal',
        detail: 'Guiding delicate gold-lit water crowns around the crimson velvet presentation case.',
      },
    ],
  },
  {
    id: 'davinci-editing',
    step: '04',
    shortLabel: 'Edit & Color Grade',
    phaseTag: 'PHASE 04 // EDITORIAL CUT, GLINT FX & LUXURY GRADE',
    title: 'DaVinci Resolve Studio Edit & 8-Node Diamond Sparkle Grade',
    tool: 'DaVinci Resolve Studio 19.1',
    fileRef: 'Elysian_Jewelry_Commercial.drp',
    image: '/pipeline/jewelry-03-editing.jpg',
    imageAspect: 'landscape',
    accent: 'cyan',
    summary:
      'Red-carpet arrival, celebrity car exit, macro facets, and velvet case plates are cut across V1–V4 inside DaVinci Resolve Studio and routed through an 8-node tree (CST → Balance → Diamond Sparkle → Skin → Gold Warmth → Halation → Film Grain → Output) calibrated on RGB Parade scopes.',
    specs: [
      { label: 'Timeline Stack', value: 'Main Plate · Glint FX · Water Comp · EndCard' },
      { label: 'Color Graph', value: '8 Nodes (Diamond Sparkle · Skin · Gold)' },
      { label: 'Finishing FX', value: 'Resolve FX Glow · Halation · Film Grain' },
    ],
    subSteps: [
      {
        code: '04.A',
        title: 'Isolated Diamond Sparkle & Gold Warmth Nodes',
        detail: 'Masking crisp white star-glints on the necklace while warming 18K gold midtones and skin.',
      },
      {
        code: '04.B',
        title: 'Night Noir Shadows & Paparazzi Flash Balance',
        detail: 'Holding deep obsidian blacks on the coupe and water backdrop via Custom Tone Curves.',
      },
    ],
  },
  {
    id: 'music-sound-design',
    step: '05',
    shortLabel: 'Music & Sound',
    phaseTag: 'PHASE 05 // ORCHESTRAL SCORE, FOLEY & LOUDNESS MASTER',
    title: 'Music Design – ELEGANCE IN FOCUS (92 BPM · C# Min)',
    tool: 'Audio Design Suite · Luxury DAW',
    fileRef: 'ELEGANCE_IN_FOCUS_AudioMix.daw',
    image: '/pipeline/jewelry-04-music.jpg',
    imageAspect: 'landscape',
    accent: 'emerald',
    summary:
      'Composed at 92.00 BPM in C# Minor, the luxury score pairs soaring Orchestral Strings, Diamond Chimes, Velvet Pad, and Sub Resonance with bespoke cinematic foley (Paparazzi Shutter FX, Water Ripple Foley, Crystal_Chime.wav, Velvet_Open.wav) mastered to -14.2 LUFS.',
    specs: [
      { label: 'Tempo & Key', value: '92.00 BPM · 4/4 · C# Minor' },
      { label: 'Bespoke Foley', value: 'Crystal_Chime · Velvet_Open · Shutter_Burst' },
      { label: 'Master Loudness', value: '-14.2 LUFS · -1.2 dBTP True Peak' },
    ],
    subSteps: [
      {
        code: '05.A',
        title: 'Shutter Burst, Crystal Chime & Ripple Sync',
        detail: 'Timing camera shutter clicks, shimmering chimes, and water swells to exact visual beats.',
      },
      {
        code: '05.B',
        title: 'Dynamics Compression & +faststart Web Encode',
        detail: 'Locking 4.0:1 @ -18 dB dynamics and muxing 1080p H.264 + AAC for instant streaming.',
      },
    ],
  },
];
