'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Box,
  Sparkles,
  Film,
  Sliders,
  Music2,
  ArrowDown,
  Maximize2,
  X,
  CheckCircle2,
  Layers,
  Activity,
} from 'lucide-react';

const STAGE_ICONS = {
  'blender-3d': Box,
  'decoration-lookdev': Sparkles,
  'image-to-video': Film,
  'davinci-editing': Sliders,
  'music-sound-design': Music2,
};

const ACCENT_THEMES = {
  cyan: {
    badge: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/35',
    glow: 'hover:border-cyan-400/50 shadow-[0_20px_50px_rgba(0,0,0,0.65),0_0_30px_rgba(6,182,212,0.08)]',
    node: 'bg-cyan-400 shadow-[0_0_16px_rgba(34,211,238,0.8)]',
    subDot: 'border-cyan-400/50 text-cyan-300 bg-cyan-950/70',
    pillActive: 'bg-cyan-400 text-black border-cyan-300 font-bold shadow-[0_0_16px_rgba(34,211,238,0.35)]',
  },
  purple: {
    badge: 'bg-purple-500/15 text-purple-300 border-purple-400/35',
    glow: 'hover:border-purple-400/50 shadow-[0_20px_50px_rgba(0,0,0,0.65),0_0_30px_rgba(168,85,247,0.08)]',
    node: 'bg-purple-400 shadow-[0_0_16px_rgba(192,132,252,0.8)]',
    subDot: 'border-purple-400/50 text-purple-300 bg-purple-950/70',
    pillActive: 'bg-purple-400 text-black border-purple-300 font-bold shadow-[0_0_16px_rgba(192,132,252,0.35)]',
  },
  violet: {
    badge: 'bg-violet-500/15 text-violet-300 border-violet-400/35',
    glow: 'hover:border-violet-400/50 shadow-[0_20px_50px_rgba(0,0,0,0.65),0_0_30px_rgba(139,92,246,0.08)]',
    node: 'bg-violet-400 shadow-[0_0_16px_rgba(167,139,250,0.8)]',
    subDot: 'border-violet-400/50 text-violet-300 bg-violet-950/70',
    pillActive: 'bg-violet-400 text-black border-violet-300 font-bold shadow-[0_0_16px_rgba(167,139,250,0.35)]',
  },
  emerald: {
    badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/35',
    glow: 'hover:border-emerald-400/50 shadow-[0_20px_50px_rgba(0,0,0,0.65),0_0_30px_rgba(16,185,129,0.08)]',
    node: 'bg-emerald-400 shadow-[0_0_16px_rgba(52,211,153,0.8)]',
    subDot: 'border-emerald-400/50 text-emerald-300 bg-emerald-950/70',
    pillActive: 'bg-emerald-400 text-black border-emerald-300 font-bold shadow-[0_0_16px_rgba(52,211,153,0.35)]',
  },
};

/** Full-resolution modal lightbox for inspecting pipeline studio UI screenshots. */
function PipelineLightbox({ activeImage, onClose }) {
  useEffect(() => {
    if (!activeImage) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeImage, onClose]);

  return (
    <AnimatePresence>
      {activeImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex flex-col items-center justify-center p-4 sm:p-8 cursor-zoom-out"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-6xl w-full flex flex-col items-center cursor-default"
          >
            <div className="w-full flex items-center justify-between mb-3 px-1">
              <div className="flex items-center space-x-2.5">
                <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-[11px] font-mono text-cyan-300 uppercase tracking-wider">
                  PHASE {activeImage.step}
                </span>
                <span className="text-sm sm:text-base font-semibold text-white">
                  {activeImage.title}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-full bg-neutral-900 hover:bg-neutral-800 border border-white/10 text-neutral-300 hover:text-white transition-colors cursor-pointer"
                aria-label="Close preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="w-full rounded-2xl overflow-hidden border border-white/15 bg-neutral-950 shadow-2xl max-h-[82vh] flex items-center justify-center">
              <img
                src={activeImage.image}
                alt={activeImage.title}
                className="w-full max-h-[80vh] object-contain"
              />
            </div>

            <p className="mt-3 text-xs font-mono text-neutral-400">
              {activeImage.tool} • {activeImage.fileRef} • Press ESC or click outside to close
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Interactive streaming production pipeline showing every creative & technical
 * stage from Blender 3D geometry through final audio mastering, flowing into the final video.
 */
export default function ProductionPipeline({
  stages,
  projectTitle,
  subtitle = 'Follow the complete end-to-end creation stream—starting with raw 3D product modeling in Blender, surface decoration & look-dev shaders, 4K image-to-video synthesis, DaVinci Resolve HDR grading, and custom spatial song design—leading straight into the finished commercial below.',
  finalAnchorId = 'final-film',
}) {
  const [activeStageId, setActiveStageId] = useState(stages[0]?.id || '');
  const [lightboxStage, setLightboxStage] = useState(null);

  useEffect(() => {
    const observers = [];
    stages.forEach((stage) => {
      const el = document.getElementById(`pipeline-${stage.id}`);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveStageId(stage.id);
            }
          });
        },
        { rootMargin: '-35% 0px -45% 0px' }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [stages]);

  const scrollToElement = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="w-full relative">
      {/* Live Pipeline Top Header + Stream Navigation Rail */}
      <div className="mb-10 md:mb-14">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-8">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/70 border border-cyan-400/30 text-[11px] font-mono uppercase tracking-[0.2em] text-cyan-300 mb-4">
              <Activity className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span>Live Streaming Production Pipeline</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
              {projectTitle}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-yellow-400">
                From Blender to Master
              </span>
            </h1>
            <p className="text-sm sm:text-base text-neutral-300 font-light leading-relaxed max-w-3xl mt-3">
              {subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => scrollToElement(finalAnchorId)}
            className="self-start lg:self-end inline-flex items-center space-x-2 px-5 py-3 rounded-full bg-yellow-500 hover:bg-yellow-400 text-black text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-[0_0_24px_rgba(234,179,8,0.3)] hover:scale-105 shrink-0 cursor-pointer"
          >
            <span>Watch Final Commercial</span>
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </button>
        </div>

        {/* Interactive Stream Node Jump Strip */}
        <div className="sticky top-20 z-30 bg-[#040711]/90 backdrop-blur-xl border border-white/10 rounded-2xl p-2.5 shadow-2xl">
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-none">
            {stages.map((stage, idx) => {
              const Icon = STAGE_ICONS[stage.id] || Layers;
              const theme = ACCENT_THEMES[stage.accent] || ACCENT_THEMES.cyan;
              const isActive = activeStageId === stage.id;
              return (
                <React.Fragment key={stage.id}>
                  <button
                    type="button"
                    onClick={() => scrollToElement(`pipeline-${stage.id}`)}
                    className={`inline-flex items-center space-x-2 px-3 py-1.5 rounded-xl text-xs font-mono transition-all shrink-0 border cursor-pointer ${
                      isActive
                        ? theme.pillActive
                        : 'bg-neutral-900/70 text-neutral-300 border-white/5 hover:border-white/20 hover:text-white'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {stage.step} {stage.shortLabel}
                    </span>
                  </button>
                  {idx < stages.length - 1 && (
                    <span className="text-neutral-600 font-mono text-xs shrink-0 select-none">→</span>
                  )}
                </React.Fragment>
              );
            })}
            <span className="text-neutral-600 font-mono text-xs shrink-0 select-none">→</span>
            <button
              type="button"
              onClick={() => scrollToElement(finalAnchorId)}
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-mono bg-yellow-500/15 text-yellow-400 border border-yellow-500/35 hover:bg-yellow-500 hover:text-black transition-all shrink-0 cursor-pointer"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>06 Final Film</span>
            </button>
          </div>
        </div>
      </div>

      {/* Streaming Vertical Timeline Rail + Connected Stage Cards */}
      <div className="relative pl-6 sm:pl-12">
        {/* Continuous Streaming Rail Background */}
        <div className="absolute left-2.5 sm:left-5 top-4 bottom-0 w-[2px] bg-gradient-to-b from-cyan-500/40 via-purple-500/40 to-yellow-500/60" />

        {/* Animated Flowing Stream Pulse Packet */}
        <motion.div
          className="absolute left-[7px] sm:left-[17px] w-2 h-16 rounded-full bg-gradient-to-b from-transparent via-cyan-300 to-transparent blur-[1px] pointer-events-none"
          animate={{ top: ['0%', '96%'] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
        />

        <div className="space-y-12">
          {stages.map((stage) => {
            const Icon = STAGE_ICONS[stage.id] || Layers;
            const theme = ACCENT_THEMES[stage.accent] || ACCENT_THEMES.cyan;
            const isVerticalAsset = stage.imageAspect === 'vertical';

            return (
              <motion.article
                key={stage.id}
                id={`pipeline-${stage.id}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="relative scroll-mt-40"
              >
                {/* Streaming Spine Node Marker */}
                <div
                  className={`absolute -left-[22px] sm:-left-[36px] top-7 w-4 h-4 rounded-full border-2 border-[#02040c] ${theme.node}`}
                />

                {/* Main Stage Card */}
                <div
                  className={`rounded-3xl border border-white/10 bg-[#060a17]/90 backdrop-blur-xl overflow-hidden transition-all duration-300 ${theme.glow}`}
                >
                  {/* Card Top Telemetry Strip */}
                  <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-7 py-3.5 border-b border-white/5 bg-black/35">
                    <div className="flex items-center space-x-3">
                      <span
                        className={`inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider border ${theme.badge}`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{stage.phaseTag}</span>
                      </span>
                    </div>
                    <div className="flex items-center space-x-3 text-[11px] font-mono text-neutral-400">
                      <span>{stage.tool}</span>
                      <span className="hidden sm:inline text-neutral-700">•</span>
                      <span className="hidden sm:inline text-neutral-500">{stage.fileRef}</span>
                    </div>
                  </div>

                  {/* Card Body: Visual Reference + Stage Engineering Details */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 p-5 sm:p-7 items-center">
                    {/* Reference Screenshot Viewer (7 cols) */}
                    <div className="lg:col-span-7">
                      <button
                        type="button"
                        onClick={() => setLightboxStage(stage)}
                        className="group relative w-full rounded-2xl overflow-hidden border border-white/10 bg-[#02040a] aspect-[16/10] flex items-center justify-center cursor-zoom-in shadow-xl"
                        title="Click to inspect full resolution"
                      >
                        {isVerticalAsset && (
                          <div
                            className="absolute inset-0 opacity-25 pointer-events-none"
                            style={{
                              backgroundImage:
                                'radial-gradient(circle at center, rgba(168,85,247,0.22), transparent 70%)',
                            }}
                          />
                        )}
                        <img
                          src={stage.image}
                          alt={`${stage.title} — ${stage.tool}`}
                          className={`w-full h-full transition-transform duration-500 group-hover:scale-[1.02] ${
                            isVerticalAsset ? 'object-contain' : 'object-cover'
                          }`}
                          loading="lazy"
                        />
                        {/* Hover Zoom Pill */}
                        <div className="absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-black/80 border border-white/15 text-[11px] font-mono text-neutral-200 flex items-center space-x-1.5 opacity-85 group-hover:opacity-100 group-hover:border-cyan-400/50 transition-all backdrop-blur-md">
                          <Maximize2 className="w-3 h-3 text-cyan-400" />
                          <span>Inspect Full UI</span>
                        </div>
                      </button>
                    </div>

                    {/* Details & Technical Spec Cards (5 cols) */}
                    <div className="lg:col-span-5 space-y-5">
                      <div>
                        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight leading-snug">
                          {stage.title}
                        </h2>
                        <p className="text-sm text-neutral-300 font-light leading-relaxed mt-2.5">
                          {stage.summary}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 gap-2.5 pt-1">
                        {stage.specs.map((spec) => (
                          <div
                            key={spec.label}
                            className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/5"
                          >
                            <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-400">
                              {spec.label}
                            </span>
                            <span className="text-xs font-medium text-neutral-100 text-right">
                              {spec.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* In-Between Micro-Steps Flowing Stream */}
                {stage.subSteps && stage.subSteps.length > 0 && (
                  <div className="mt-5 ml-2 sm:ml-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {stage.subSteps.map((sub) => (
                      <div
                        key={sub.code}
                        className="relative rounded-2xl border border-white/10 bg-[#050813]/85 px-4 py-3.5 hover:border-cyan-500/30 transition-colors"
                      >
                        <div className="flex items-center space-x-2 mb-1.5">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-mono font-semibold border ${theme.subDot}`}
                          >
                            {sub.code}
                          </span>
                          <span className="text-xs font-semibold text-neutral-100 leading-snug">
                            {sub.title}
                          </span>
                        </div>
                        <p className="text-xs text-neutral-400 font-light leading-relaxed">
                          {sub.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>

        {/* Stream Convergence Connector Into Final Commercial Below */}
        <div className="relative mt-14 pt-2 pb-6">
          <div className="absolute -left-[22px] sm:-left-[36px] top-4 w-4 h-4 rounded-full border-2 border-[#02040c] bg-yellow-400 shadow-[0_0_20px_rgba(250,204,21,0.9)]" />
          <div className="inline-flex items-center space-x-2.5 px-4 py-2 rounded-full bg-yellow-500/10 border border-yellow-500/35 text-xs font-mono uppercase tracking-widest text-yellow-400">
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
            <span>Pipeline Complete • Stream Terminated Into Final Master Deliverable Below</span>
          </div>
        </div>
      </div>

      {/* Full-Resolution Screenshot Lightbox */}
      <PipelineLightbox
        activeImage={lightboxStage}
        onClose={() => setLightboxStage(null)}
      />
    </section>
  );
}
