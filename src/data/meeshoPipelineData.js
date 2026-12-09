/**
 * Complete end-to-end visual production pipeline stages for Meesho Festive Finds (/work/10),
 * flowing from Blender 4.0 retail prop modeling through festive look-dev, 4K unboxing motion
 * synthesis, DaVinci Resolve grading, and 122 BPM MEESHO FESTIVE sound design.
 */
export const meeshoPipelineStages = [
  {
    id: 'blender-3d',
    step: '01',
    shortLabel: 'Blender 3D',
    phaseTag: 'PHASE 01 // 3D RETAIL PROP & STAGE LAYOUT',
    title: '3D Gift Box, Shopping Bag & Smartphone Rig in Blender',
    tool: 'Blender 4.0 · Cycles GPU Compute',
    fileRef: 'Meesho_FestiveFinds_Initial.blend',
    image: '/pipeline/meesho-01-blender.jpg',
    imageAspect: 'landscape',
    accent: 'cyan',
    summary:
      'Production begins in Blender 4.0 by blocking out the hero e-commerce props inside a Studio_Cyc sweep—sculpting the embossed GiftBox with bow ribbon, structured ShoppingBag, Phone_Hero device, and overhead hanging fairy lights lit at 1024 Cycles samples (1920x1080 @ 60fps).',
    specs: [
      { label: 'Hero Geometry', value: 'GiftBox · ShoppingBag · Phone_Hero' },
      { label: 'Asset Library', value: 'GiftBox.blend · Bag.blend · Studio_HDRI.exr' },
      { label: 'Render Sampling', value: 'Cycles GPU · 1024 Samples @ 60fps' },
    ],
    subSteps: [
      {
        code: '01.A',
        title: 'Embossed GiftBox & Ribbon Topology',
        detail: 'Modeling chamfered lid seams, satin bow folds, and raised front emblem relief.',
      },
      {
        code: '01.B',
        title: 'Phone_Hero & ShoppingBag Proportion Lock',
        detail: 'Calibrating real-world retail prop scale against the cyclorama and overhead string lights.',
      },
      {
        code: '01.C',
        title: 'Studio_HDRI & Key_Light Shadow Direction',
        detail: 'Dialing warm interior bounce lighting before texture and color pass dressing.',
      },
    ],
  },
  {
    id: 'decoration-lookdev',
    step: '02',
    shortLabel: 'Decorate & Look-Dev',
    phaseTag: 'PHASE 02 // FESTIVE BRANDING, WARDROBE & GRAPHIC STAGING',
    title: 'Meesho Brand Packaging, Fairy Lights & Value-Prop Layout',
    tool: 'PBR Packaging & Festive Look-Dev',
    fileRef: 'Meesho_FestiveFinds_LookDev.exr',
    image: '/pipeline/meesho-01b-decoration.jpg',
    imageAspect: 'landscape',
    accent: 'purple',
    summary:
      'Raw studio geometry is dressed in signature Meesho magenta-gold palettes—projecting festive packaging graphics onto the purple unboxing box, pink carry bag, and stacked kraft parcels alongside warm fairy bokeh and the four key offer badges.',
    specs: [
      { label: 'Brand Dressing', value: 'Purple Foil Box · Pink Carry Bag · Parcels' },
      { label: 'Atmosphere', value: 'Warm Fairy String Bokeh & Magenta Wash' },
      { label: 'Hero Callouts', value: 'Cash on Delivery · Easy Returns · Low Prices' },
    ],
    subSteps: [
      {
        code: '02.A',
        title: 'Boutique-to-Home Look Consistency',
        detail: 'Matching mall rack lighting and cozy living-room fairy-light warmth across hero frames.',
      },
      {
        code: '02.B',
        title: 'Source Frame Curation for AI Motion',
        detail: 'Locking clean smartphone UI and festive unboxing plates for image-to-video conditioning.',
      },
    ],
  },
  {
    id: 'image-to-video',
    step: '03',
    shortLabel: 'Img-to-Video AI',
    phaseTag: 'PHASE 03 // 4K IMAGE-TO-VIDEO UNBOXING SYNTHESIS',
    title: '4K Widescreen Motion Synthesis & App Discovery Reveal',
    tool: 'AI Motion Studio · 16:9 4K',
    fileRef: 'festive_meesho_reveal_v1.mp4',
    image: '/pipeline/meesho-02-img2video.jpg',
    imageAspect: 'landscape',
    accent: 'violet',
    summary:
      'Real boutique keyframes (shopper pulling out her smartphone, opening the Meesho app, and the festive Finds showcase) feed into our 16:9 4K Image-to-Video engine (3840x2160 @ 30fps, Motion Medium 65, Camera Zoom In)—generating natural camera push-ins and fluid apparel motion.',
    specs: [
      { label: 'Input Conditioning', value: 'Base Frame (App) + Festive Box Ref' },
      { label: 'Output Master', value: '16:9 · 4K (3840x2160) · 30fps' },
      { label: 'Camera & Motion', value: 'Zoom In · Motion Strength 65' },
    ],
    subSteps: [
      {
        code: '03.A',
        title: 'Sequential Lid-Lift & Expression Continuity',
        detail: 'Generating natural smile transitions and warm interior light spill across all 5 keyframes.',
      },
      {
        code: '03.B',
        title: 'Logo & Typography Edge Preservation',
        detail: 'Locking clean purple "meesho" box lettering throughout smooth handheld push-ins.',
      },
    ],
  },
  {
    id: 'davinci-editing',
    step: '04',
    shortLabel: 'Edit & Color Grade',
    phaseTag: 'PHASE 04 // EDITORIAL CUT, UI COMP & 8-NODE GRADE',
    title: 'DaVinci Resolve Studio Edit, Sparkles FX & Warm Grade',
    tool: 'DaVinci Resolve Studio 19.1',
    fileRef: 'Meesho_FestiveFinds_Commercial.drp',
    image: '/pipeline/meesho-03-editing.jpg',
    imageAspect: 'landscape',
    accent: 'cyan',
    summary:
      'Mall discovery shots, smartphone app UI composites (V2 UI Comp), Sparkles FX (V3), and the Meesho Finds end-card (V4) are edited in DaVinci Resolve Studio and graded across an 8-node tree (CST → Balance → Skin → Magenta → Warmth → Glow → Grain → Output) balanced on RGB Parade scopes.',
    specs: [
      { label: 'Timeline Stack', value: 'Main Plate · UI Comp · Sparkles FX · EndCard' },
      { label: 'Color Graph', value: '8 Nodes (CST · Skin · Magenta · Warmth · Glow)' },
      { label: 'Finishing FX', value: 'Glow · Halation · Film Grain + RGB Parade' },
    ],
    subSteps: [
      {
        code: '04.A',
        title: 'App Screen Replacement & Finger Occlusion Mask',
        detail: 'Compositing crisp Designer Suit & Meesho logo screens onto the handheld smartphone.',
      },
      {
        code: '04.B',
        title: 'Magenta & Gold Hue Separation',
        detail: 'Boosting signature brand purples without shifting warm festive skin tones.',
      },
    ],
  },
  {
    id: 'music-sound-design',
    step: '05',
    shortLabel: 'Music & Sound',
    phaseTag: 'PHASE 05 // MEESHO FESTIVE SCORE, UI SFX & MASTER',
    title: 'Music Design – MEESHO FESTIVE (122 BPM · G Maj · -14.2 LUFS)',
    tool: 'Audio Design Suite · 7-Stem DAW',
    fileRef: 'Meesho_Festive_Promo_v3.daw',
    image: '/pipeline/meesho-04-music.jpg',
    imageAspect: 'landscape',
    accent: 'emerald',
    summary:
      'Scored at an upbeat 122.00 BPM in G Major, the festive soundtrack layers Main Festive Theme, Pop Pluck, Percussion Groove, and Warm Bass with crisp digital foley stems (UI Tap/Swipe SFX, Unboxing Whoosh, Sparkle Chimes, Box_Open.wav, App_Tap.wav) compressed 4.0:1 and mastered to -14.2 LUFS.',
    specs: [
      { label: 'Tempo & Key', value: '122.00 BPM · 4/4 · G Major' },
      { label: 'SFX Stems', value: 'Box_Open · App_Tap · Sparkle_Chime · Whoosh' },
      { label: 'Master Chain', value: 'Parametric EQ · Comp (4.0:1) · -14.2 LUFS' },
    ],
    subSteps: [
      {
        code: '05.A',
        title: 'App Tap, Swipe & Unboxing Sparkle Sync',
        detail: 'Locking App_Tap.wav and Sparkle_Chime.wav cues directly onto on-screen shopper actions.',
      },
      {
        code: '05.B',
        title: 'Broadcast Loudness & +faststart Web Encode',
        detail: 'Hitting -14.2 LUFS integrated loudness and muxing 1080p H.264 + AAC for zero-buffer playback.',
      },
    ],
  },
];
