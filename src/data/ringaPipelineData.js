/**
 * Complete end-to-end visual production pipeline stages for Ringa (/work/6),
 * flowing from initial Blender 3D modeling through final audio mastering and video delivery.
 */
export const ringaPipelineStages = [
  {
    id: 'blender-3d',
    step: '01',
    shortLabel: 'Blender 3D',
    phaseTag: 'PHASE 01 // 3D MODELING & SCENE LAYOUT',
    title: 'Product 3D Modeling & Botanical Scene Assembly',
    tool: 'Blender 4.x · Cycles Engine',
    fileRef: 'RINGA_Commercial_Initial.blend',
    image: '/pipeline/ringa-01-blender.jpg',
    imageAspect: 'landscape',
    accent: 'cyan',
    summary:
      'Every frame begins in physical 3D space. We model the 355mL RINGA beverage can with clean quad topology, construct the studio cyclorama sweep, and arrange hero botanical props—blackberries, sliced lemon wedges, lavender sprigs, and procedural water droplets—under a calibrated 4-point Cycles lighting rig.',
    specs: [
      { label: 'Hero Mesh', value: 'RINGA_Can (Quad Sub-D)' },
      { label: 'Botanical Assets', value: 'Blackberry · Lemon · Lavender' },
      { label: 'Render Sampling', value: 'Cycles 1024 Samples @ 60fps' },
    ],
    subSteps: [
      {
        code: '01.A',
        title: 'Cylindrical UV Unwrap & Label Plane Projection',
        detail: 'Unwrapping Can_Label geometry with zero pole distortion for crisp metallic typography.',
      },
      {
        code: '01.B',
        title: 'Procedural Water_Droplet Geometry Nodes',
        detail: 'Scattering variable-radius condensation beads across the can surface and studio floor.',
      },
      {
        code: '01.C',
        title: 'Cam_Hero 85mm Framing & Depth Target Lock',
        detail: 'Calibrating focal distance, rim area lights, and golden studio bounce ratios.',
      },
    ],
  },
  {
    id: 'decoration-lookdev',
    step: '02',
    shortLabel: 'Decorate & Look-Dev',
    phaseTag: 'PHASE 02 // PRODUCT DECORATION & SHADER LOOK-DEV',
    title: 'Label Artwork, PBR Condensation & Studio Lighting',
    tool: 'Cycles Shader Nodes · ACEScg',
    fileRef: 'RINGA_LookDev_Shaders_v04.exr',
    image: '/pipeline/ringa-01b-decoration.jpg',
    imageAspect: 'vertical',
    accent: 'purple',
    summary:
      'Once geometry is locked, the raw clay scene is decorated with high-DPI Elderberry + Lavender Lemonade packaging artwork, brushed aluminum micro-roughness maps, refractive IOR 1.333 condensation droplets, and warm subsurface scattering across the citrus pulp and fresh berries.',
    specs: [
      { label: 'Surface Shaders', value: 'Anisotropic Foil + Matte Ink' },
      { label: 'Droplet Optics', value: 'Refractive Water IOR 1.333' },
      { label: 'Lighting Profile', value: 'Warm Golden Rim + Soft Key' },
    ],
    subSteps: [
      {
        code: '02.A',
        title: 'Micro-Condensation Trail & Specular Roll-Off',
        detail: 'Sculpting gravity-streaked water trails around the RINGA crest for tactile refreshment.',
      },
      {
        code: '02.B',
        title: 'AOV Pass Extraction & Hero Styleframe Curation',
        detail: 'Exporting Specular, Z-Depth, and CryptoMatte passes to lock vertical 9:16 source keyframes.',
      },
    ],
  },
  {
    id: 'image-to-video',
    step: '03',
    shortLabel: 'Img-to-Video AI',
    phaseTag: 'PHASE 03 // IMAGE-TO-VIDEO MOTION SYNTHESIS',
    title: '4K Image-to-Video Generation & Fluid Physics',
    tool: 'Neural Motion Engine · 9:16 4K',
    fileRef: 'RINGA_I2V_Kinetic_Batch_4K',
    image: '/pipeline/ringa-02-img2video.jpg',
    imageAspect: 'landscape',
    accent: 'violet',
    summary:
      'Curated hero stills enter our Image-to-Video synthesis pipeline at 9:16 vertical 4K. Motion seeds drive high-speed liquid crown explosions, airborne blackberry and lemon spins, and orbital camera push-ins while preserving strict packaging label consistency frame-over-frame.',
    specs: [
      { label: 'Target Format', value: '9:16 Vertical · 4K Resolution' },
      { label: 'Motion Pass', value: '5s High-Speed Splash Bursts' },
      { label: 'Temporal Lock', value: 'Typography Consistency Guard' },
    ],
    subSteps: [
      {
        code: '03.A',
        title: 'Multi-Seed Camera Trajectory & Splash Control',
        detail: 'Selecting the cleanest floating berry, lavender, and water-arc physics takes from batch renders.',
      },
      {
        code: '03.B',
        title: 'Optical-Flow 60fps Interpolation & De-Flicker',
        detail: 'Smoothing high-velocity water droplets into silky 1,000fps-style commercial slow motion.',
      },
    ],
  },
  {
    id: 'davinci-editing',
    step: '04',
    shortLabel: 'Edit & Color Grade',
    phaseTag: 'PHASE 04 // EDITORIAL CUT, VFX COMP & HDR GRADE',
    title: 'Multi-Track Timeline Editing & 17-Node Color Pipeline',
    tool: 'DaVinci Resolve Studio 19.1',
    fileRef: 'STORY_v03_FINAL.drp',
    image: '/pipeline/ringa-03-editing.jpg',
    imageAspect: 'landscape',
    accent: 'cyan',
    summary:
      'All synthesized plates and CG overlays converge inside DaVinci Resolve Studio. Seven stacked video tracks blend micro-bubbles, floating dust particles, volumetric flares, and compound can rotations before passing through a 17-node color tree for filmic halation, bloom, grain, and HDR scope balance.',
    specs: [
      { label: 'Timeline Stack', value: '7 Video Tracks · 4 Audio Stems' },
      { label: 'Color Graph', value: '17 Nodes (CST · HSL · Halation · Bloom)' },
      { label: 'Scope Calibration', value: 'Vectorscope + HDR RGB Parade' },
    ],
    subSteps: [
      {
        code: '04.A',
        title: 'FX Particle Layering & Compound Can Rotation',
        detail: 'Compositing Bubbles_Comp, Dust_Particles, and Light_Flares across beat-locked markers.',
      },
      {
        code: '04.B',
        title: 'Planar Window Tracking & Label Pop Qualification',
        detail: 'Isolating purple botanical hues via HSL qualifier to make the RINGA label radiate.',
      },
    ],
  },
  {
    id: 'music-sound-design',
    step: '05',
    shortLabel: 'Music & Sound',
    phaseTag: 'PHASE 05 // CUSTOM SCORE, FOLEY & SPATIAL MASTERING',
    title: 'Song Design, Liquid Foley Layering & -14.2 LUFS Master',
    tool: 'Audio Design Suite · 48kHz / 24-bit',
    fileRef: 'RINGA_30s_MusicDesign.daw',
    image: '/pipeline/ringa-04-music.jpg',
    imageAspect: 'landscape',
    accent: 'emerald',
    summary:
      'Sound gives liquid motion weight and appetite appeal. We score an original rhythmic synth-pluck track paired with frame-accurate foley stems—strawberry splash, rising carbonation bubbles, can rotation whooshes, and crisp fizz loops—spatialized in binaural/Atmos and mastered to -14.2 LUFS.',
    specs: [
      { label: 'Loudness Target', value: '-14.2 LUFS / -1.0 dBTP Ceiling' },
      { label: 'Stem Architecture', value: 'Music · Fruit SFX · Can Foley · Air' },
      { label: 'Spatial Field', value: 'Stereo / Dolby Atmos / Binaural' },
    ],
    subSteps: [
      {
        code: '05.A',
        title: 'Frame-Accurate Splash & Riser Transient Sync',
        detail: 'Pinning Strawberry_Splash, Berry_Pop, and Transition_Riser waveforms to exact cut frames.',
      },
      {
        code: '05.B',
        title: 'Multiband Mastering & Web Stream Muxing',
        detail: 'Applying warm saturation (12%), stereo imaging (+18%), and H.264 +faststart delivery encoding.',
      },
    ],
  },
];
