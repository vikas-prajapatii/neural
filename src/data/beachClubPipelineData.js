/**
 * Complete end-to-end visual production pipeline stages for Riviera / Ciel Mar Beach Club (/work/7),
 * flowing from Blender 4.0 resort architecture & cocktail modeling through signature cocktail look-dev,
 * 9:16 4K motion synthesis, DaVinci Resolve teal-gold grading, and 118 BPM tropical scoring.
 */
export const beachClubPipelineStages = [
  {
    id: 'blender-3d',
    step: '01',
    shortLabel: 'Blender 3D',
    phaseTag: 'PHASE 01 // 3D RESORT ARCHITECTURE & COCKTAIL RIG',
    title: '3D Ciel Mar Archway, Resort Pool & Crystal Glass in Blender',
    tool: 'Blender 4.0 · Cycles GPU Compute',
    fileRef: 'CielMar_BeachClub_Initial.blend',
    image: '/pipeline/beach-01-blender.jpg',
    imageAspect: 'landscape',
    accent: 'cyan',
    summary:
      'Production opens in Blender 4.0 by blocking out the Mediterranean resort environment—modeling the signature Ciel Mar arched gateway (Archway_Main), curved Pool_Basin, draped Cabanas, swaying Palm_Trees, and a foreground faceted Cocktail_Glass lit by coastal Sun_Key_Light at 1024 Cycles samples (1080x1920 @ 60fps).',
    specs: [
      { label: 'Scene Assets', value: 'Archway_Main · Pool_Basin · Cabanas' },
      { label: 'Hero Prop', value: 'Cocktail_Glass (1,420 Vertices)' },
      { label: 'Render Target', value: 'Cycles GPU · 1080x1920 @ 60fps' },
    ],
    subSteps: [
      {
        code: '01.A',
        title: 'Mediterranean Archway & Terrace Layout',
        detail: 'Modeling stucco archway proportions, terraced pool steps, and beachfront sightlines.',
      },
      {
        code: '01.B',
        title: 'Palm Canopy & Cabana Lounger Scatter',
        detail: 'Populating Archway.blend, PalmTree.blend, and Lounger.blend assets across the deck.',
      },
      {
        code: '01.C',
        title: 'Coastal_HDRI & Sun_Key_Light Elevation',
        detail: 'Calibrating warm late-afternoon shadow angles across white plaster and water caustics.',
      },
    ],
  },
  {
    id: 'decoration-lookdev',
    step: '02',
    shortLabel: 'Decorate & Look-Dev',
    phaseTag: 'PHASE 02 // SIGNATURE COCKTAIL SHADERS & CREST LOOK-DEV',
    title: 'Cut-Crystal Refraction, Crushed Ice & Ciel Mar Crest Dressing',
    tool: 'PBR Glass & Ice Shader Look-Dev',
    fileRef: 'CielMar_SignatureCocktail_LookDev.exr',
    image: '/pipeline/beach-01b-decoration.jpg',
    imageAspect: 'vertical',
    accent: 'purple',
    summary:
      'Next, raw 3D surfaces are dressed for coastal luxury—projecting the etched Ciel Mar Beach Club emblem onto diamond-cut crystal glassware filled with glowing turquoise curaçao, glistening crushed ice cubes, caramelized pineapple garnish, and sunlit ocean-palm depth of field.',
    specs: [
      { label: 'Glass & Ice', value: 'Diamond-Cut Crystal + Crushed Ice SSS' },
      { label: 'Brand Crest', value: 'CIEL MAR BEACH CLUB Etched Print' },
      { label: 'Backdrop', value: 'Turquoise Pool · Ocean Horizon Bokeh' },
    ],
    subSteps: [
      {
        code: '02.A',
        title: 'Turquoise Liquid Dispersion & Condensation',
        detail: 'Balancing vibrant cyan subsurface transmission against crisp sunlit ice highlights.',
      },
      {
        code: '02.B',
        title: 'Vertical 9:16 Source Frame Lock',
        detail: 'Exporting clean portrait keyframes for archway drone sweeps, cocktail close-ups, and resort sunsets.',
      },
    ],
  },
  {
    id: 'image-to-video',
    step: '03',
    shortLabel: 'Img-to-Video AI',
    phaseTag: 'PHASE 03 // 9:16 4K DRONE & LIFESTYLE MOTION SYNTHESIS',
    title: '4K Vertical Image-to-Video Generation & Crowd Flow',
    tool: 'VidioAI · Image to Video Studio (9:16 4K)',
    fileRef: 'cielmar_beach_club_4k.mp4',
    image: '/pipeline/beach-02-img2video.jpg',
    imageAspect: 'landscape',
    accent: 'violet',
    summary:
      'Curated resort keyframes (Ciel Mar archway and signature cocktail plates) enter the 9:16 4K Image-to-Video workspace with Slow Drone Tilt camera motion—generating fluid guest movement through the Mediterranean arch, shimmering pool ripples, and gentle ocean breeze.',
    specs: [
      { label: 'Target Format', value: '9:16 Vertical · 4K · 5s Bursts' },
      { label: 'Camera Motion', value: 'Slow Drone Tilt' },
      { label: 'Keyframe Strip', value: 'Sunset → Archway → Toast → Cocktail' },
    ],
    subSteps: [
      {
        code: '03.A',
        title: 'Archway Walkthrough & Shadow Continuity',
        detail: 'Maintaining crisp Ciel Mar signage and synchronized long afternoon shadows across moving guests.',
      },
      {
        code: '03.B',
        title: 'Coastal Pool Shimmer & Palm Breeze Motion',
        detail: 'Animating realistic turquoise water caustics and organic palm frond sway.',
      },
    ],
  },
  {
    id: 'davinci-editing',
    step: '04',
    shortLabel: 'Edit & Color Grade',
    phaseTag: 'PHASE 04 // EDITORIAL CUT, TEAL BOOST & SUN GLOW GRADE',
    title: 'DaVinci Resolve Studio Edit & Aqua-Teal Color Pipeline',
    tool: 'DaVinci Resolve Studio 19.1',
    fileRef: 'CielMar_BeachClub_Commercial.drp',
    image: '/pipeline/beach-03-editing.jpg',
    imageAspect: 'landscape',
    accent: 'cyan',
    summary:
      'Resort aerials, poolside cocktail toasts, and ocean plates are cut across 4 stacked video tracks (V1–V4) inside DaVinci Resolve Studio and graded through an 8-node tree (CST → Balance → Aqua Teal → Skin → Sun Glow → Halation → Grain → Output) with Resolve FX Teal Boost (0.75), Glow (0.40), and Film Grain (0.35).',
    specs: [
      { label: 'Timeline Stack', value: 'Main Plate · Ocean Comp · Cocktail · Title' },
      { label: 'Color Graph', value: '8 Nodes (CST · Aqua Teal · Skin · Sun Glow)' },
      { label: 'Resolve FX', value: 'Teal Boost 0.75 · Glow 0.40 · Grain 0.35' },
    ],
    subSteps: [
      {
        code: '04.A',
        title: 'Aqua-Teal Water & Cocktail Separation',
        detail: 'Isolating cyan pool and cocktail hues while preserving warm sun-kissed skin tones.',
      },
      {
        code: '04.B',
        title: 'Custom S-Curve & RGB Parade Calibration',
        detail: 'Balancing golden sunset warmth with clean Mediterranean white highlights.',
      },
    ],
  },
  {
    id: 'music-sound-design',
    step: '05',
    shortLabel: 'Music & Sound',
    phaseTag: 'PHASE 05 // SUMMER IN RETROGRADE SCORE & COASTAL FOLEY',
    title: 'Music Design – SUMMER IN RETROGRADE (118 BPM · F Maj)',
    tool: 'Audio Design Suite · Tropical DAW',
    fileRef: 'SUMMER_IN_RETROGRADE_AudioMix.daw',
    image: '/pipeline/beach-04-music.jpg',
    imageAspect: 'landscape',
    accent: 'emerald',
    summary:
      'Set at 118.00 BPM in F Major, the sunlit score weaves Tropical Pluck, Sunset Pad, Bongo Groove, and Warm Bass alongside immersive beach foley (Ocean_Surf.wav, Cocktail_Clink.wav, Pool_Splash.wav, Palm_Breeze.wav), shaped with 6-band EQ, 4.0:1 compression, and mastered to -14.2 LUFS.',
    specs: [
      { label: 'Tempo & Key', value: '118.00 BPM · 4/4 · F Major' },
      { label: 'Coastal Foley', value: 'Ocean_Surf · Cocktail_Clink · Pool_Splash' },
      { label: 'Master Loudness', value: '-14.2 LUFS · -1.2 dBTP True Peak' },
    ],
    subSteps: [
      {
        code: '05.A',
        title: 'Poolside Glass Clink & Splash Transient Sync',
        detail: 'Aligning crisp ice clinks and water splashes to the exact toast and pool reveal cuts.',
      },
      {
        code: '05.B',
        title: 'Master Loudness & +faststart Web Encode',
        detail: 'Locking -14.2 LUFS headroom and muxing 9:16 H.264 + AAC for instant mobile playback.',
      },
    ],
  },
];
