/**
 * Complete end-to-end visual production pipeline stages for Elysian Perfume (/work/5),
 * flowing from Blender 4.0 faceted crystal bottle modeling through shader decoration,
 * 4K vertical mist synthesis, DaVinci Resolve grading, and Perfume Ingredients DAW mastering.
 */
export const elysianPipelineStages = [
  {
    id: 'blender-3d',
    step: '01',
    shortLabel: 'Blender 3D',
    phaseTag: 'PHASE 01 // 3D CRYSTAL BOTTLE & STUDIO RIG',
    title: 'Faceted Crystal Bottle Modeling & Cycles Refraction',
    tool: 'Blender 4.0 · Cycles GPU Compute',
    fileRef: 'Khamrah_Lattafa.blend',
    image: '/pipeline/elysian-01-blender.jpg',
    imageAspect: 'landscape',
    accent: 'cyan',
    summary:
      'Production opens in Blender 4.0 by modeling the faceted luxury fragrance bottle (Bottle_Glass, Cap_Glass, Spray_Nozzle, Liquid, Label_Plane) inside a Studio_Cyclorama rig lit by 5 directional studio emitters (Key, Fill, Rim, Top, Area_Back) and rendered via Cycles GPU Compute at 1024 samples.',
    specs: [
      { label: 'Bottle Assemblies', value: 'Bottle_Glass · Cap_Glass · Spray_Nozzle' },
      { label: 'Shader Libraries', value: 'Glass_Mat · Liquid_Mat · Studio_HDRI.exr' },
      { label: 'Render Sampling', value: 'Cycles GPU · 1024 Samples (Denoised)' },
    ],
    subSteps: [
      {
        code: '01.A',
        title: 'Diagonal Crystal Bevel & Heavy Base Topology',
        detail: 'Sculpting crisp glass prism facets on both bottle walls and the interlocking square crystal cap.',
      },
      {
        code: '01.B',
        title: 'Amber Liquid Volume & Brushed Metallic Nozzle',
        detail: 'Fitting the inner cognac-amber fragrance core and metallic atomizer inside the refractive shell.',
      },
      {
        code: '01.C',
        title: 'Gold-Foil Label_Plane & 5-Light Gobo Array',
        detail: 'Positioning warm volumetric light shafts across the studio floor for rich amber reflections.',
      },
    ],
  },
  {
    id: 'decoration-lookdev',
    step: '02',
    shortLabel: 'Decorate & Look-Dev',
    phaseTag: 'PHASE 02 // ATOMIZER MIST & WARM INTERIOR LOOK-DEV',
    title: 'Golden Atomizer Plume, Skin Warmth & Keyframe Lock',
    tool: 'Look-Dev & Volumetric Mist Pass',
    fileRef: 'Elysian_Spray_LookDev_v03.exr',
    image: '/pipeline/elysian-01b-decoration.jpg',
    imageAspect: 'vertical',
    accent: 'purple',
    summary:
      'The 3D fragrance vessel is integrated into intimate golden-hour interior staging—dressing the shot with backlit amber bottle refraction, tactile atomizer plume dispersion, warm bedside bokeh, and realistic skin highlight roll-off to lock our vertical 9:16 source plates.',
    specs: [
      { label: 'Volumetric FX', value: 'Fine Atomizer Plume & Golden Dust' },
      { label: 'Lighting Mood', value: 'Warm Amber Key + Soft Bokeh Practical' },
      { label: 'Source Frame', value: '9:16 Vertical Hero Plate (lady_spray.jpg)' },
    ],
    subSteps: [
      {
        code: '02.A',
        title: 'Subsurface Amber Refraction & Mist Scattering',
        detail: 'Calibrating warm rim light transmission through fine airborne fragrance droplets.',
      },
      {
        code: '02.B',
        title: 'Source Plate Conditioning for AI Motion',
        detail: 'Locking crisp vertical framing and hand-bottle ergonomics before motion synthesis.',
      },
    ],
  },
  {
    id: 'image-to-video',
    step: '03',
    shortLabel: 'Img-to-Video AI',
    phaseTag: 'PHASE 03 // IMAGE-TO-VIDEO & MIST PARTICLE MOTION',
    title: '4K Vertical Spray Motion & Keyframe Curves',
    tool: 'Image to Video · AI Motion 4K',
    fileRef: 'Perfume_Spray_9x16_4K.mp4',
    image: '/pipeline/elysian-02-img2video.jpg',
    imageAspect: 'landscape',
    accent: 'violet',
    summary:
      'Feeding lady_spray.jpg into our 9:16 4K Image-to-Video engine with Motion Strength set to 0.75, we keyframe a 7-second Cinematic Push In curve—synchronizing Camera Push In, Scale, Position, Mist/Particles, and Lighting Glow tracks for silky hair movement and luminous spray dispersion.',
    specs: [
      { label: 'Format & Quality', value: '9:16 (Vertical) · 4K · 24fps Base' },
      { label: 'Motion Rig', value: 'Cinematic Push In · Strength 0.75' },
      { label: 'Animated Curves', value: 'Camera · Scale · Position · Mist · Glow' },
    ],
    subSteps: [
      {
        code: '03.A',
        title: 'Mist / Particles & Light Rays Activation',
        detail: 'Driving realistic swirling micro-droplets through backlit golden rays over 0s–7s.',
      },
      {
        code: '03.B',
        title: 'Character Motion & Bottle Stability Lock',
        detail: 'Maintaining natural micro-expression, soft hair drift, and firm glass silhouette.',
      },
    ],
  },
  {
    id: 'davinci-editing',
    step: '04',
    shortLabel: 'Edit & Color Grade',
    phaseTag: 'PHASE 04 // EDITORIAL CUT, MIST BOOST & COLOR GRADE',
    title: 'DaVinci Resolve Studio Edit & 5-Node Mist Grade',
    tool: 'DaVinci Resolve Studio · Color & FX',
    fileRef: 'Perfume_Commercial_Edit.drp',
    image: '/pipeline/elysian-03-editing.jpg',
    imageAspect: 'landscape',
    accent: 'cyan',
    summary:
      'Vertical hero shots are assembled along V1 inside DaVinci Resolve Studio and sculpted across a 5-node color tree (01 Primaries → 02 Skin → 03 Mist Boost → 04 Glow → 05 Final), tuning Resolve FX Mist/Particles (Amount 0.650), Glow (0.550), Film Grain (0.150), and Vignette (-0.450).',
    specs: [
      { label: 'Color Pipeline', value: 'Primaries · Skin · Mist Boost · Glow · Final' },
      { label: 'Resolve FX', value: 'Mist 0.65 · Glow 0.55 · Grain 0.15' },
      { label: 'Scopes & Tone', value: 'Contrast 1.200 · Saturation 1.25 · Soft Clip' },
    ],
    subSteps: [
      {
        code: '04.A',
        title: 'Dedicated Mist Boost & Specular Highlights',
        detail: 'Lifting airborne fragrance cloud radiance (0.400 highlights) without clipping skin tones.',
      },
      {
        code: '04.B',
        title: 'Custom S-Curve & RGB Parade Balancing',
        detail: 'Grounding deep velvet shadows (-0.10) while enriching warm honey-gold midtones.',
      },
    ],
  },
  {
    id: 'music-sound-design',
    step: '05',
    shortLabel: 'Music & Sound',
    phaseTag: 'PHASE 05 // PERFUME INGREDIENTS SCORE & AROMA REVERB',
    title: 'Music Design – Perfume Ingredients (120 BPM · D Min)',
    tool: 'Audio Design Suite · Fragrance DAW',
    fileRef: 'Music_Design_Perfume_Ingredients.daw',
    image: '/pipeline/elysian-04-music.jpg',
    imageAspect: 'landscape',
    accent: 'emerald',
    summary:
      'Arranged in D Minor at 120 BPM, the sensory score blends Ambient Pad, Texture-Dust, Pluck-Spice, Bells-Sparkle, and Warm Bass with tactile botanical stems (Vanilla_Sweet.wav, Cocoa_Rich.wav, Spice_Warm.wav, Amber_Resin.wav), shaped through Aroma Space reverb (2.8s decay), 130% stereo width, and -14.2 LUFS mastering.',
    specs: [
      { label: 'Tempo & Key', value: '120.00 BPM · 4/4 · D Minor' },
      { label: 'Texture Library', value: 'Vanilla_Sweet · Cocoa_Rich · Amber_Resin' },
      { label: 'Spatial & Master', value: 'Aroma Space Reverb · Width 130% · -14.2 LUFS' },
    ],
    subSteps: [
      {
        code: '05.A',
        title: 'Aroma Bloom & Sparkle Bell Swell Sync',
        detail: 'Timing shimmering bells, spice plucks, and whoosh sweeps to the exact atomizer spray burst.',
      },
      {
        code: '05.B',
        title: '130% Stereo Widening & +faststart Web Encode',
        detail: 'Balancing compression (4.0:1 @ -18.0 dB) and muxing H.264 + AAC for instant vertical playback.',
      },
    ],
  },
];
