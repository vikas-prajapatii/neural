'use client';

import React, { useRef, useEffect } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUp, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { workVideos } from '../page';
import ProductionPipeline from '@/components/ProductionPipeline';
import { ringaPipelineStages } from '@/data/ringaPipelineData';
import { midnightPipelineStages } from '@/data/midnightPipelineData';
import { serumPipelineStages } from '@/data/serumPipelineData';
import { elysianPipelineStages } from '@/data/elysianPipelineData';
import { meeshoPipelineStages } from '@/data/meeshoPipelineData';
import { beachClubPipelineStages } from '@/data/beachClubPipelineData';
import { jewelryPipelineStages } from '@/data/jewelryPipelineData';

const PIPELINES_BY_ID = {
  6: {
    stages: ringaPipelineStages,
    subtitle:
      'Follow the complete end-to-end creation stream—starting with raw 3D can modeling in Blender, surface decoration & condensation shaders, 4K image-to-video splash synthesis, DaVinci Resolve HDR grading, and custom spatial song design—leading straight into the finished Ringa commercial below.',
  },
  4: {
    stages: midnightPipelineStages,
    subtitle:
      'Follow the complete end-to-end creation stream—starting with Blender 3D glass flacon modeling, desert shader decoration, 4K multi-reference image-to-video rose morphs, DaVinci Resolve 65mm film grading, and custom 8-stem synth scoring—leading straight into the finished Midnight Scent commercial below.',
  },
  8: {
    stages: serumPipelineStages,
    subtitle:
      'Follow the complete end-to-end creation stream—starting with Blender 3D fluted bottle & dropper modeling, amber glass look-dev, 4K liquid-dynamics image-to-video synthesis, DaVinci Resolve 8-node color grading, and 120 BPM HYDRATION sound design—leading straight into the finished Botanical Serum commercial below.',
  },
  5: {
    stages: elysianPipelineStages,
    subtitle:
      'Follow the complete end-to-end creation stream—starting with Blender 4.0 faceted crystal bottle modeling, warm atomizer look-dev, 4K vertical mist synthesis, DaVinci Resolve 5-node Mist Boost grading, and 120 BPM Perfume Ingredients sound design—leading straight into the finished Elysian commercial below.',
  },
  10: {
    stages: meeshoPipelineStages,
    subtitle:
      'Follow the complete end-to-end creation stream—starting with Blender 4.0 gift box & retail prop modeling, festive Meesho packaging look-dev, 4K unboxing motion synthesis, DaVinci Resolve 8-node color grading, and 122 BPM MEESHO FESTIVE sound design—leading straight into the finished commercial below.',
  },
  7: {
    stages: beachClubPipelineStages,
    subtitle:
      'Follow the complete end-to-end creation stream—starting with Blender 4.0 Ciel Mar archway & pool modeling, signature cocktail shader look-dev, 9:16 4K coastal motion synthesis, DaVinci Resolve aqua-teal grading, and 118 BPM Summer In Retrograde sound design—leading straight into the finished Beach Club film below.',
  },
  3: {
    stages: jewelryPipelineStages,
    subtitle:
      'Follow the complete end-to-end creation stream—starting with Blender 4.0 diamond necklace & velvet case modeling, 18K gold & gem dispersion look-dev, 16:9 4K macro orbit motion synthesis, DaVinci Resolve 8-node diamond sparkle grading, and 92 BPM orchestral scoring—leading straight into the finished Luxury Jewelry film below.',
  },
};

export default function WorkDetail({ params }) {
  const id = parseInt(params.id);
  const videoIndex = workVideos.findIndex((v) => v.id === id);

  if (videoIndex === -1) {
    notFound();
  }

  const video = workVideos[videoIndex];

  // Calculate next and previous indexes for navigation loop
  const prevIndex = (videoIndex - 1 + workVideos.length) % workVideos.length;
  const nextIndex = (videoIndex + 1) % workVideos.length;
  const prevVideo = workVideos[prevIndex];
  const nextVideo = workVideos[nextIndex];

  const videoRef = useRef(null);
  const finalSectionRef = useRef(null);
  const pipelineConfig = PIPELINES_BY_ID[id] || null;
  const hasPipeline = Boolean(pipelineConfig);

  // Play video directly on load for standard detail pages;
  // for pipeline pages (/work/6, /work/4), wait until the visitor scrolls down to the final video.
  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    const tryPlay = () => {
      videoEl.muted = false;
      const playPromise = videoEl.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          videoEl.muted = true;
          videoEl.play().catch(() => {});
        });
      }
    };

    if (!hasPipeline) {
      tryPlay();
      return undefined;
    }

    const target = finalSectionRef.current;
    if (!target) return undefined;

    let playedOnce = false;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !playedOnce) {
            playedOnce = true;
            tryPlay();
          }
        });
      },
      { threshold: 0.3 }
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [id, hasPipeline]);

  return (
    <main className="flex-grow bg-[#02040c] text-white min-h-screen pt-28 pb-24 relative z-10 flex flex-col justify-between overflow-x-hidden">
      {/* Background ambient radial gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-cyan-950/10 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-[20%] right-[-10%] w-[50%] h-[50%] bg-cyan-950/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 w-full flex-grow flex flex-col justify-center">
        
        {/* Navigation Back button */}
        <div className="w-full mb-10">
          <Link 
            href="/work" 
            className="inline-flex items-center text-xs font-semibold uppercase tracking-widest text-neutral-400 hover:text-white transition-colors duration-200 group"
          >
            <ArrowLeft className="w-3.5 h-3.5 mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to Vault
          </Link>
        </div>

        {/* Optional Streaming Production Pipeline Shown First (Top -> Scroll -> Video Below) */}
        {hasPipeline && (
          <div className="mb-16">
            <ProductionPipeline
              stages={pipelineConfig.stages}
              projectTitle={video.shortTitle}
              subtitle={pipelineConfig.subtitle}
              finalAnchorId="final-film"
            />
          </div>
        )}

        {/* Final Deliverable Video Player Section (Placed Downside Below Pipeline on /work/6) */}
        <section
          id="final-film"
          ref={finalSectionRef}
          className={`w-full ${
            hasPipeline
              ? 'scroll-mt-28 rounded-3xl border border-yellow-500/25 bg-[#050915]/90 p-6 sm:p-10 shadow-[0_25px_70px_rgba(0,0,0,0.85),0_0_40px_rgba(234,179,8,0.08)]'
              : ''
          }`}
        >
          {hasPipeline && (
            <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-8 border-b border-white/10">
              <div>
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-yellow-500/15 border border-yellow-500/35 text-[11px] font-mono uppercase tracking-widest text-yellow-400 mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>PHASE 06 // FINAL PRODUCT</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                  Final Master Commercial Film
                </h2>
              </div>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-neutral-300 hover:text-white transition-colors cursor-pointer"
              >
                <ArrowUp className="w-3.5 h-3.5 text-cyan-400" />
                <span>Back to Top of Pipeline</span>
              </button>
            </div>
          )}

          {/* Dynamic 2-column layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center w-full">
          
          {/* Left Column: Video Player (Original Aspect Support) */}
          <div className="lg:col-span-7 w-full flex justify-center">
            {video.aspect === 'vertical' ? (
              /* Vertical Phone Mockup */
              <div className="w-full max-w-[320px] aspect-[9/16] rounded-[2.5rem] border-8 border-neutral-800 bg-neutral-950 overflow-hidden shadow-[0_30px_70px_rgba(0,0,0,0.95),0_0_40px_rgba(6,182,212,0.15)] ring-1 ring-cyan-500/10 relative">
                {/* Phone notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-5 bg-neutral-800 rounded-b-2xl z-30 flex items-center justify-center">
                  <div className="w-12 h-1 bg-neutral-950 rounded-full"></div>
                </div>
                <video
                  ref={videoRef}
                  className="w-full h-full object-cover relative z-10"
                  controls
                  loop
                  playsInline
                  preload="metadata"
                >
                  <source src={video.src} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            ) : (
              /* Widescreen Landscape Player */
              <div className="w-full aspect-[16/9] rounded-2xl border border-neutral-800/80 bg-neutral-950 overflow-hidden shadow-[0_30px_70px_rgba(0,0,0,0.95),0_0_40px_rgba(6,182,212,0.15)] ring-1 ring-cyan-500/10">
                <video
                  ref={videoRef}
                  className="w-full h-full object-cover"
                  controls
                  loop
                  playsInline
                  preload="metadata"
                >
                  <source src={video.src} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            )}
          </div>

          {/* Right Column: Private Island Style Details Card */}
          <div className="lg:col-span-5 space-y-8 font-sans">
            <div>
              {hasPipeline ? (
                <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight uppercase text-yellow-500 leading-none">
                  {video.shortTitle}
                </h3>
              ) : (
                <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight uppercase text-yellow-500 leading-none">
                  {video.shortTitle}
                </h1>
              )}
              <p className="text-xs text-neutral-400 font-mono tracking-widest uppercase mt-2">
                {video.tagline || video.title}
              </p>
            </div>

            <p className="text-sm text-neutral-300 font-light leading-relaxed font-sans">
              {video.description}
            </p>

            {hasPipeline && (
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-neutral-500">Client</div>
                  <div className="text-xs font-semibold text-neutral-200 mt-1">{video.client}</div>
                </div>
                <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-neutral-500">Pipeline Engine</div>
                  <div className="text-xs font-semibold text-cyan-300 mt-1">{video.aiGeneration}</div>
                </div>
              </div>
            )}
          </div>

          </div>
        </section>

        {/* Next/Prev Navigation Row at Bottom */}
        <div className="border-t border-neutral-900/60 mt-16 pt-8 flex items-center justify-between w-full text-xs font-mono uppercase tracking-widest">
          {/* Previous Project Navigator */}
          <Link 
            href={`/work/${prevVideo.id}`} 
            className="flex items-center space-x-2 text-neutral-500 hover:text-yellow-500 transition-colors group cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 text-yellow-500 group-hover:-translate-x-1 transition-transform" />
            <span className="hidden sm:inline text-neutral-500">Previous Project</span>
            <span className="text-neutral-300 font-bold block sm:inline sm:before:content-[':\00a0']">
              {prevVideo.shortTitle}
            </span>
          </Link>

          {/* Next Project Navigator */}
          <Link 
            href={`/work/${nextVideo.id}`} 
            className="flex items-center space-x-2 text-neutral-500 hover:text-yellow-500 transition-colors group cursor-pointer"
          >
            <span className="hidden sm:inline text-neutral-500">Next Project</span>
            <span className="text-neutral-300 font-bold block sm:inline sm:after:content-['\00a0:']">
              {nextVideo.shortTitle}
            </span>
            <ChevronRight className="w-4 h-4 text-yellow-500 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

      </div>
    </main>
  );
}
