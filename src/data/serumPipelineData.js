/**
 * Complete end-to-end visual production pipeline stages for Luxe Botanical Serum (/work/8),
 * flowing from Blender 3D dropper-bottle modeling through shader look-dev, 4K liquid
 * motion synthesis, DaVinci Resolve HDR color grading, and HYDRATION sound design.
 */
export const serumPipelineStages = [
  {
    id: 'blender-3d',
    step: '01',
    shortLabel: 'Blender 3D',
    phaseTag: 'PHASE 01 // 3D MODELING & DROPPER ASSEMBLY',
    title: '3D Serum Bottle, Glass Pipette & Floral Scene Setup',
    tool: 'Blender 4.x · Cycles Engine',
    fileRef: 'EstéeLauder_AdvancedNightRepair_Initial.blend',
    image: '/pipeline/serum-01-blender.jpg',
    imageAspect: 'landscape',
    accent: 'cyan',
    summary:
      'Production starts in Blender by engineering the fluted amber-glass serum flacon and dropper assembly (Bottle_Body, Dropper, Cap_Ring, Cap_Top, Pipette, Label), surrounded by sculpted Lily_Flower, Petal, Serum_Droplet, and Liquid_Pool assets inside a Cycles HDRI studio rig.',
    specs: [
      { label: 'Product Rig', value: 'Bottle_Body · Dropper · Cap_Ring · Pipette' },
      { label: 'Floral & Liquid Assets', value: 'Lily_Flower · Petal · Serum_Droplet' },
      { label: 'Render Sampling', value: 'Cycles 1024 Samples @ 60fps' },
    ],
    subSteps: [
      {
        code: '01.A',
        title: 'Fluted Glass Bevels & Threaded Neck Modeling',
        detail: 'Constructing crisp helical bottle threads and square-corner refraction ridges in quad topology.',
      },
      {
        code: '01.B',
        title: 'Glass Pipette & Serum Droplet Placement',
        detail: 'Rigging the suspended pipette tip and golden meniscus droplet for macro hero framing.',
      },
      {
        code: '01.C',
        title: 'Studio_Cyclorama & 4-Point Area Lighting',
        detail: 'Dialing Key_Light, Fill_Light, Rim_Light, and Area_Back rays for radiant golden shadows.',
      },
    ],
  },
  {
    id: 'decoration-lookdev',
    step: '02',
    shortLabel: 'Decorate & Look-Dev',
    phaseTag: 'PHASE 02 // PRODUCT DECORATION & AMBER GLASS SHADING',
    title: 'Amber Refraction, Gold Foil Typography & Golden Caustics',
    tool: 'Cycles Shader Nodes · Macro Look-Dev',
    fileRef: 'Serum_AmberGlass_LookDev.exr',
    image: '/pipeline/serum-01b-decoration.jpg',
    imageAspect: 'landscape',
    accent: 'purple',
    summary:
      'With geometry locked, the flacon is dressed in deep obsidian-amber translucent glass shaders, metallic gold cap collars, luminous golden serum oil absorption inside the glass pipette, and silky studio shadow gradients to produce Keyframe 01.',
    specs: [
      { label: 'Glass Material', value: 'Deep Amber Absorption + Specular Coat' },
      { label: 'Serum Viscosity', value: 'Golden Refractive IOR 1.47 Oil Shader' },
      { label: 'Backdrop', value: 'Warm Champagne Caustic Gradient' },
    ],
    subSteps: [
      {
        code: '02.A',
        title: 'Internal Amber Absorption & Rim Caustics',
        detail: 'Tuning glass volume absorption so backlit threads glow warm gold against deep brown shadows.',
      },
      {
        code: '02.B',
        title: 'Keyframe 01 Lock for Motion Conditioning',
        detail: 'Exporting razor-sharp 16:9 hero stills to anchor the Image-to-Video camera and liquid passes.',
      },
    ],
  },
  {
    id: 'image-to-video',
    step: '03',
    shortLabel: 'Img-to-Video AI',
    phaseTag: 'PHASE 03 // IMAGE-TO-VIDEO & LIQUID DYNAMICS',
    title: '4K Multi-Clip Motion Generation & Serum Flow Physics',
    tool: 'Neural Motion Engine · 16:9 4K',
    fileRef: 'Serum_Hydration_Scene_7s_4K',
    image: '/pipeline/serum-02-img2video.jpg',
    imageAspect: 'landscape',
    accent: 'violet',
    summary:
      'Keyframe 01 enters the 16:9 4K Image-to-Video workspace with tuned motion vectors—Camera Move (Dolly In 0.65), Liquid Dynamics (0.80), Particle/Bubble (0.70), and Glow & Lighting (0.75)—orchestrating a 7.0s multi-clip sequence from Bottle Close through Dropper Approach, Serum Dripping, Liquid Swirl, and Final Hero Shot.',
    specs: [
      { label: 'Scene Timeline', value: '7.0s Multi-Clip (0.0s → 6.0s Hero)' },
      { label: 'Motion Controls', value: 'Dolly In 0.65 · Liquid 0.80 · Glow 0.75' },
      { label: 'Render Target', value: '16:9 Widescreen · 4K 30fps' },
    ],
    subSteps: [
      {
        code: '03.A',
        title: 'Dropper Approach & Golden Droplet Release',
        detail: 'Generating smooth 1.5s–2.8s slow-motion viscous serum bead detachment from the pipette.',
      },
      {
        code: '03.B',
        title: 'Golden Liquid Swirl & Label Stability Lock',
        detail: 'Sweeping fluid waves around the base at 4.5s while keeping front typography crystal sharp.',
      },
    ],
  },
  {
    id: 'davinci-editing',
    step: '04',
    shortLabel: 'Edit & Color Grade',
    phaseTag: 'PHASE 04 // TIMELINE EDITING & LUMINOUS COLOR GRADE',
    title: 'DaVinci Resolve Studio Edit, 8-Node Grade & Film Glow',
    tool: 'DaVinci Resolve Studio · Color & FX',
    fileRef: 'EsteeLauder_AdvancedNightRepair_Commercial.drp',
    image: '/pipeline/serum-03-editing.jpg',
    imageAspect: 'landscape',
    accent: 'cyan',
    summary:
      'Generated widescreen shots are cut on V1 inside DaVinci Resolve Studio and routed through an 8-node color graph (Balance → Contrast → Skin Tone → Warmth → Glow → Halation → Look → Output), sculpting radiant golden warmth (Temp 120.0, Contrast 1.200) with subtle Glow (0.450), Halation (0.400), and Film Grain (0.150).',
    specs: [
      { label: 'Node Pipeline', value: '8 Nodes (Balance · Warmth · Glow · Halation)' },
      { label: 'Resolve FX', value: 'Glow 0.45 · Halation 0.40 · Grain 0.15' },
      { label: 'Color Calibration', value: 'Custom Curves · Soft Clip · RGB Parade' },
    ],
    subSteps: [
      {
        code: '04.A',
        title: 'Warmth & Amber Highlight Roll-Off Curves',
        detail: 'Shaping luxurious honey-gold highlights and rich velvet blacks using Soft Clip (0.050–0.980).',
      },
      {
        code: '04.B',
        title: 'Optical Halation & Micro-Vignette Framing',
        detail: 'Adding subtle studio lens bloom around specular glass edges to pull focus onto the bottle.',
      },
    ],
  },
  {
    id: 'music-sound-design',
    step: '05',
    shortLabel: 'Music & Sound',
    phaseTag: 'PHASE 05 // HYDRATION SCORE, WATER FOLEY & MASTER',
    title: 'Music Design – HYDRATION (120 BPM · A Min · -14.2 LUFS)',
    tool: 'Audio Design Suite · 8-Stem DAW',
    fileRef: 'Music_Design_HYDRATION_120BPM.daw',
    image: '/pipeline/serum-04-music.jpg',
    imageAspect: 'landscape',
    accent: 'emerald',
    summary:
      'Built at 120 BPM in A Minor, the HYDRATION soundtrack weaves together Ambient Pad, Hydro Texture, Pluck Arp, Synth Lead, and Sub Bass alongside custom Water & Liquid foley stems (Water_Flow.wav, Bubble_Rise.wav, Splash_Subtle.wav, Liquid_Sweep.wav), EQ-sculpted, compressed (4.0:1 @ -18.0 dB), and mastered to -14.2 LUFS.',
    specs: [
      { label: 'Musical Key & Tempo', value: '120.00 BPM · 4/4 · A Minor' },
      { label: 'Sound Library', value: 'Water_Flow · Bubble_Rise · Liquid_Sweep' },
      { label: 'Master Chain', value: 'Hydration EQ · Comp (4.0:1) · -14.2 LUFS' },
    ],
    subSteps: [
      {
        code: '05.A',
        title: 'Hydro Texture & Dropper Impulse Alignment',
        detail: 'Syncing gentle liquid sweeps and bubble rises to the exact frame of serum droplet impact.',
      },
      {
        code: '05.B',
        title: 'Stereo Master Preview & +faststart Web Encode',
        detail: 'Verifying crisp headroom at -14.2 LUFS and muxing 1080p H.264 + AAC for instant playback.',
      },
    ],
  },
];
