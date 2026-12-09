/**
 * Complete end-to-end visual production pipeline stages for Midnight Scent (/work/4),
 * flowing from Blender 3D glass bottle modeling through DaVinci Resolve color grading,
 * custom audio synthesis, and the final playable commercial.
 */
export const midnightPipelineStages = [
  {
    id: 'blender-3d',
    step: '01',
    shortLabel: 'Blender 3D',
    phaseTag: 'PHASE 01 // 3D MODELING & GLASS PHYSICS',
    title: '3D Perfume Bottle Modeling & Principled Glass Setup',
    tool: 'Blender 4.x · Principled BSDF',
    fileRef: 'HauntedRose_Bottle_Master.blend',
    image: '/pipeline/midnight-01-blender.jpg',
    imageAspect: 'landscape',
    accent: 'cyan',
    summary:
      'Production starts by sculpting the Haunted Rose Eau de Parfum flacon in Blender with over 1.24M vertices across 7 structured objects—heavy glass shell (Transmission 1.000, IOR 1.520, thickness 0.008m), internal amber liquid volume, sculpted matte stone cap, and studio softbox + gobo shadow rig.',
    specs: [
      { label: 'Mesh Topology', value: '1,248,620 Vertices · 7 Objects' },
      { label: 'Glass Shader', value: 'Transmission 1.000 · IOR 1.520' },
      { label: 'Lighting Rig', value: 'Key · Fill · Rim · Softbox' },
    ],
    subSteps: [
      {
        code: '01.A',
        title: 'Refractive Glass Wall & Internal Liquid Mesh',
        detail: 'Modeling concentric 0.008m glass thickness and meniscus curvature for authentic caustic reflections.',
      },
      {
        code: '01.B',
        title: 'Label_Plane Projection & Textured Matte Cap',
        detail: 'Mapping the Future Society Haunted Rose label cleanly across the front chamfered recess.',
      },
      {
        code: '01.C',
        title: 'Cyclorama Backdrop & Diagonal Window Gobo',
        detail: 'Sculpting soft studio diagonal light shafts behind the bottle for high-fashion depth.',
      },
    ],
  },
  {
    id: 'decoration-lookdev',
    step: '02',
    shortLabel: 'Decorate & Look-Dev',
    phaseTag: 'PHASE 02 // PRODUCT DECORATION & ENVIRONMENT LOOK-DEV',
    title: 'Iridescent Label Foil, Golden Parfum & Desert Staging',
    tool: 'PBR Shader Look-Dev · Desert Plate',
    fileRef: 'HauntedRose_Desert_LookDev.exr',
    image: '/pipeline/midnight-01b-decoration.jpg',
    imageAspect: 'vertical',
    accent: 'purple',
    summary:
      'Next, we dress the 3D flacon inside sunlit sandstone terrain—combining the vibrant magenta-emerald gradient label artwork, golden sunlit liquid caustics inside the base, and coarse mineral sand micro-displacement to establish our signature source look-dev frames.',
    specs: [
      { label: 'Packaging Print', value: '50 ML / 1.6 FL OZ Foil Label' },
      { label: 'Environment', value: 'Sunlit Sandstone Micro-Grain' },
      { label: 'Optical Pass', value: 'Base Glass Caustic Dispersion' },
    ],
    subSteps: [
      {
        code: '02.A',
        title: 'Sandstone Surface Detail & Specular Warmth',
        detail: 'Balancing harsh desert sunlight against warm amber liquid refraction through the glass.',
      },
      {
        code: '02.B',
        title: 'Hero Still Curation for Multi-Ref Sequencing',
        detail: 'Locking clean vertical product keyframes alongside macro crimson rose plates.',
      },
    ],
  },
  {
    id: 'image-to-video',
    step: '03',
    shortLabel: 'Img-to-Video AI',
    phaseTag: 'PHASE 03 // IMAGE-TO-VIDEO & MULTI-REF TRANSITION',
    title: '4K Image-to-Video Generation & Dewdrop Rose Morphs',
    tool: 'Neural Motion Engine · Multi-Ref 4K',
    fileRef: 'HauntedRose_SpicyRose_I2V_4K',
    image: '/pipeline/midnight-02-img2video.jpg',
    imageAspect: 'landscape',
    accent: 'violet',
    summary:
      'Dual reference frames—the sunlit perfume bottle and crimson rose petals covered in macro dewdrops—enter the Image-to-Video generator at 4K. Sequences animate slow camera push-ins, glistening water-bead movement, and sensory fragrance-to-botanical transitions.',
    specs: [
      { label: 'Reference Pipeline', value: 'Bottle Plate → Crimson Rose Sequence' },
      { label: 'Output Quality', value: '4K Master · 5s Kinetic Clips' },
      { label: 'Generated Variations', value: '4 Curated Macro Motion Passes' },
    ],
    subSteps: [
      {
        code: '03.A',
        title: 'Multi-Reference Sequence Bridging',
        detail: 'Chaining product hero plates into macro Spicy Rose petal and droplet visual metaphors.',
      },
      {
        code: '03.B',
        title: 'Temporal Stabilization & Dewdrop Sharpness',
        detail: 'Eliminating micro-shimmer across delicate water reflections and glass highlights.',
      },
    ],
  },
  {
    id: 'davinci-editing',
    step: '04',
    shortLabel: 'Edit & Color Grade',
    phaseTag: 'PHASE 04 // EDITORIAL CUT & 65MM FILM COLOR GRADE',
    title: 'DaVinci Resolve Editing, Color Pipeline & 65mm Film Look',
    tool: 'DaVinci Resolve · Color & Film Look',
    fileRef: 'Timeline_1_HauntedRose_65mm.drp',
    image: '/pipeline/midnight-03-editing.jpg',
    imageAspect: 'landscape',
    accent: 'cyan',
    summary:
      'Inside DaVinci Resolve, editorial beauty shots and product sequences are cut along V1/V2 tracks and routed through a DaVinci Wide Gamut CST pipeline—featuring Primary, Balance, Skin, Look, and Vignette nodes topped with a 65mm Film Look (Grain 0.28, Halation 0.35, Bloom 0.20).',
    specs: [
      { label: 'Color Science', value: 'Rec.709 → DaVinci Wide Gamut' },
      { label: 'Node Pipeline', value: 'Primary · Balance · Skin · Look · Vignette' },
      { label: '65mm Film Look', value: 'Grain 0.28 · Halation 0.35 · Bloom 0.20' },
    ],
    subSteps: [
      {
        code: '04.A',
        title: 'Editorial Shot Pacing & Beauty Cut Assembly',
        detail: 'Intercutting dramatic golden-lit close-ups with fluid bottle and botanical transitions.',
      },
      {
        code: '04.B',
        title: 'Custom Tone Curves & RGB Parade Scopes',
        detail: 'Shaping deep shadow roll-off with Soft Clip (0.050–0.950) and rich golden-bronze highlights.',
      },
    ],
  },
  {
    id: 'music-sound-design',
    step: '05',
    shortLabel: 'Music & Sound',
    phaseTag: 'PHASE 05 // SYNTH ARRANGEMENT, FOLEY & LOUDNESS MASTER',
    title: 'Custom Atmospheric Music Design & -14.2 LUFS Mix',
    tool: 'Audio Design Suite · 8-Stem DAW',
    fileRef: 'HauntedRose_30s_AudioMix.daw',
    image: '/pipeline/midnight-04-music.jpg',
    imageAspect: 'landscape',
    accent: 'emerald',
    summary:
      'An 8-stem arrangement builds emotional tension from Intro through Build, Main Theme, Peak, and Outro—blending warm analog Synth Pads, Pluck Arps, deep Bass, Percussion, Riser/FX, Whooshes, and Impacts shaped with parametric EQ, 4.0:1 compression, and mastered to -14.2 LUFS.',
    specs: [
      { label: 'Arrangement', value: 'Intro → Build → Main Theme → Peak → Outro' },
      { label: 'Mix Processing', value: 'Parametric EQ · Comp (4.0:1 @ -18 dB)' },
      { label: 'Master Loudness', value: '-14.2 LUFS Stereo Balanced' },
    ],
    subSteps: [
      {
        code: '05.A',
        title: 'Filter Sweeps, Whooshes & Impact Cue Sync',
        detail: 'Automating Synth Pad cutoff and Riser/FX swells to hit on exact cut transitions.',
      },
      {
        code: '05.B',
        title: 'Final Stereo Mastering & +faststart Web Encode',
        detail: 'Checking L/R loudness meters (-14.2 LUFS) and muxing H.264 + AAC for instant streaming.',
      },
    ],
  },
];
