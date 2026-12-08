'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Play, Square, Layers, MoveHorizontal } from 'lucide-react';

/**
 * Interactive 3-second Before/After breakdown component comparing the
 * 3D blockout / raw pass against the final color-graded shot.
 * Supports pointer/touch wipe scrubbing, 3s auto-sweep, and live 3s motion clip playback.
 */
export default function BeforeAfterBreakdown({ video, matchAspect = false }) {
  const breakdown = video?.breakdown;
  const isVertical = video?.aspect === 'vertical';

  const [splitPos, setSplitPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);
  const [isPlaying3s, setIsPlaying3s] = useState(false);
  const [clipProgress, setClipProgress] = useState(0);

  const containerRef = useRef(null);
  const clipVideoRef = useRef(null);
  const rafRef = useRef(null);

  // Subtle 3-second auto-sweep cycle when idle so the breakdown feels alive
  useEffect(() => {
    if (isPlaying3s || isInteracting || isDragging) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      return;
    }

    let startTime = null;
    const cycleMs = 3000;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = (timestamp - startTime) % cycleMs;
      const phase = (elapsed / cycleMs) * Math.PI * 2;
      // Smooth sine sweep between 22% and 78% over 3.0 seconds
      const nextPos = 50 + Math.sin(phase) * 28;
      setSplitPos(nextPos);
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isPlaying3s, isInteracting, isDragging]);

  // Handle 3s motion breakdown clip playback & loop
  useEffect(() => {
    const vid = clipVideoRef.current;
    if (!vid) return;

    if (isPlaying3s) {
      vid.currentTime = 0;
      vid.play().catch(() => {});
    } else {
      vid.pause();
      setClipProgress(0);
    }
  }, [isPlaying3s]);

  const updateSplitFromClientX = useCallback((clientX) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, rawPct));
    setSplitPos(clamped);
  }, []);

  const handlePointerDown = (e) => {
    if (isPlaying3s) return;
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
    setIsInteracting(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
    updateSplitFromClientX(e.clientX);
  };

  const handlePointerMove = (e) => {
    if (!isDragging || isPlaying3s) return;
    e.stopPropagation();
    updateSplitFromClientX(e.clientX);
  };

  const handlePointerUp = (e) => {
    if (!isDragging) return;
    e.stopPropagation();
    setIsDragging(false);
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  };

  if (!breakdown) return null;

  const beforeLabel = breakdown.beforeLabel || '3D Blockout / Raw';
  const afterLabel = breakdown.afterLabel || 'Final Grade';
  const mediaFitClass =
    matchAspect && isVertical
      ? 'object-cover'
      : isVertical
        ? 'object-contain'
        : 'object-cover';

  const aspectClass =
    matchAspect && isVertical ? 'aspect-[9/16] max-w-[320px] mx-auto' : 'aspect-[16/9]';

  const elapsedSeconds = ((clipProgress / 100) * 3.0).toFixed(1);

  return (
    <div
      className="mt-3.5 rounded-xl border border-neutral-800/80 bg-[#050812]/95 overflow-hidden shadow-lg transition-colors duration-300 hover:border-cyan-500/30"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Top Breakdown Header Bar */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-white/5 bg-neutral-950/80 gap-2">
        <div className="flex items-center space-x-2 min-w-0">
          <span className="inline-flex items-center space-x-1 px-1.5 py-0.5 rounded bg-cyan-500/10 border border-cyan-400/25 text-[10px] font-mono font-semibold text-cyan-400 tracking-wider shrink-0">
            <Layers className="w-2.5 h-2.5" />
            <span>3S BREAKDOWN</span>
          </span>
          <span className="text-[11px] text-neutral-400 font-mono truncate hidden sm:inline">
            {beforeLabel} → {afterLabel}
          </span>
        </div>

        {/* Mode Switcher: Wipe vs 3s Motion Clip */}
        <div className="flex items-center space-x-1 shrink-0">
          <button
            type="button"
            onClick={() => setIsPlaying3s(false)}
            className={`px-2 py-1 rounded-md text-[10px] font-mono uppercase tracking-wider transition-colors cursor-pointer ${
              !isPlaying3s
                ? 'bg-white/10 text-white border border-white/15'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Compare
          </button>
          <button
            type="button"
            onClick={() => setIsPlaying3s((prev) => !prev)}
            className={`inline-flex items-center space-x-1 px-2 py-1 rounded-md text-[10px] font-mono uppercase tracking-wider transition-all cursor-pointer ${
              isPlaying3s
                ? 'bg-cyan-400 text-black font-bold shadow-[0_0_12px_rgba(34,211,238,0.4)]'
                : 'bg-cyan-500/15 text-cyan-300 border border-cyan-400/30 hover:bg-cyan-400 hover:text-black'
            }`}
          >
            {isPlaying3s ? (
              <>
                <Square className="w-2.5 h-2.5 fill-current" />
                <span>Stop 3s</span>
              </>
            ) : (
              <>
                <Play className="w-2.5 h-2.5 fill-current" />
                <span>Play 3s</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Visual Breakdown Viewport */}
      <div
        ref={containerRef}
        className={`relative w-full ${aspectClass} bg-[#03050c] overflow-hidden select-none ${
          isPlaying3s ? 'cursor-default' : 'cursor-ew-resize touch-none'
        }`}
        onMouseEnter={() => setIsInteracting(true)}
        onMouseLeave={() => {
          setIsInteracting(false);
          setIsDragging(false);
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        {/* Subtle viewport backdrop grid for vertical pillarbox framing */}
        {isVertical && !matchAspect && (
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(34,211,238,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,211,238,0.12) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          />
        )}

        {isPlaying3s ? (
          /* Mode 1: Real 3-Second Live Motion Breakdown Reel */
          <div className="relative w-full h-full">
            <video
              ref={clipVideoRef}
              src={breakdown.clip3s}
              className={`w-full h-full ${mediaFitClass}`}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              onTimeUpdate={(e) => {
                const el = e.currentTarget;
                if (el.duration) {
                  setClipProgress((el.currentTime / el.duration) * 100);
                }
              }}
            />
            {/* Live Breakdown HUD Overlay */}
            <div className="absolute top-2 left-2.5 px-2 py-0.5 rounded bg-black/75 border border-cyan-400/30 text-[9px] font-mono uppercase tracking-widest text-cyan-300 backdrop-blur-sm pointer-events-none">
              3D BLOCKOUT → FINAL GRADE
            </div>
            <div className="absolute top-2 right-2.5 px-2 py-0.5 rounded bg-black/75 border border-white/10 text-[9px] font-mono text-neutral-200 backdrop-blur-sm pointer-events-none">
              {elapsedSeconds}s / 3.0s
            </div>
            {/* Bottom 3-Second Timeline Bar */}
            <div className="absolute bottom-0 inset-x-0 h-1 bg-white/15 pointer-events-none">
              <div
                className="h-full bg-cyan-400 transition-all duration-75 ease-linear"
                style={{ width: `${clipProgress}%` }}
              />
            </div>
          </div>
        ) : (
          /* Mode 2: Interactive Before / After Wipe Comparison */
          <div className="relative w-full h-full">
            {/* Base Layer: AFTER (Final Color-Graded Shot) */}
            <img
              src={breakdown.afterImg}
              alt={`${video.title} — ${afterLabel}`}
              className={`absolute inset-0 w-full h-full ${mediaFitClass} pointer-events-none`}
              loading="lazy"
              draggable={false}
            />

            {/* Top Clipped Layer: BEFORE (3D Blockout / Raw Frame) */}
            <img
              src={breakdown.beforeImg}
              alt={`${video.title} — ${beforeLabel}`}
              className={`absolute inset-0 w-full h-full ${mediaFitClass} pointer-events-none`}
              style={{ clipPath: `inset(0 ${100 - splitPos}% 0 0)` }}
              loading="lazy"
              draggable={false}
            />

            {/* Corner Pass Badges */}
            {splitPos > 22 && (
              <div className="absolute top-2 left-2.5 px-2 py-0.5 rounded bg-black/80 border border-white/15 text-[9px] font-mono uppercase tracking-wider text-neutral-200 backdrop-blur-sm pointer-events-none">
                {beforeLabel}
              </div>
            )}
            {splitPos < 78 && (
              <div className="absolute top-2 right-2.5 px-2 py-0.5 rounded bg-cyan-950/85 border border-cyan-400/40 text-[9px] font-mono uppercase tracking-wider text-cyan-300 backdrop-blur-sm pointer-events-none">
                {afterLabel}
              </div>
            )}

            {/* Vertical Glowing Divider + Drag Handle */}
            <div
              className="absolute inset-y-0 w-0.5 bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.9)] pointer-events-none z-10"
              style={{ left: `${splitPos}%` }}
            >
              <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-slate-950/90 border border-cyan-400 text-cyan-300 shadow-[0_0_14px_rgba(34,211,238,0.5)] flex items-center justify-center">
                <MoveHorizontal className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Quick Preset Strip */}
      <div className="flex items-center justify-between px-3 py-1.5 bg-neutral-950/90 border-t border-white/5 text-[10px] font-mono text-neutral-400">
        <div className="flex items-center space-x-2">
          <button
            type="button"
            onClick={() => {
              setIsPlaying3s(false);
              setIsInteracting(true);
              setSplitPos(94);
            }}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Raw
          </button>
          <span className="text-neutral-700">/</span>
          <button
            type="button"
            onClick={() => {
              setIsPlaying3s(false);
              setIsInteracting(true);
              setSplitPos(50);
            }}
            className="hover:text-cyan-400 transition-colors cursor-pointer"
          >
            50:50
          </button>
          <span className="text-neutral-700">/</span>
          <button
            type="button"
            onClick={() => {
              setIsPlaying3s(false);
              setIsInteracting(true);
              setSplitPos(6);
            }}
            className="hover:text-cyan-300 transition-colors cursor-pointer"
          >
            Final
          </button>
        </div>
        <span className="text-[9px] text-neutral-500 uppercase tracking-wider">
          {isPlaying3s ? '3.0s Motion Pass' : 'Drag slider or play 3s'}
        </span>
      </div>
    </div>
  );
}
