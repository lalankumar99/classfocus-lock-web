"use client";

import type { DemoSceneConfig } from "./types";
import { formatVideoClock } from "./types";

interface VideoControlsProps {
  scenes: DemoSceneConfig[];
  activeIndex: number;
  elapsedMs: number;
  totalMs: number;
  isPlaying: boolean;
  speed: number;
  onTogglePlay: () => void;
  onCycleSpeed: () => void;
  onReplay: () => void;
  onSeekMs: (ms: number) => void;
  onJumpScene: (index: number) => void;
}

export default function VideoControls({
  scenes,
  activeIndex,
  elapsedMs,
  totalMs,
  isPlaying,
  speed,
  onTogglePlay,
  onCycleSpeed,
  onReplay,
  onSeekMs,
  onJumpScene,
}: VideoControlsProps) {
  const activeScene = scenes[activeIndex];
  const overallPct = totalMs > 0 ? Math.min(100, (elapsedMs / totalMs) * 100) : 0;

  // Compute chapter boundary offsets for subtle markers on the scrubber
  let runningMs = 0;
  const chapterOffsets = scenes.map((scene) => {
    const startPct = (runningMs / totalMs) * 100;
    runningMs += scene.durationMs;
    return startPct;
  });

  return (
    <div className="w-full max-w-[336px] space-y-3">
      {/* Main Video Player Control Deck */}
      <div className="rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 p-3 shadow-[0_5px_0_0_#d5e1f2,0_12px_26px_-10px_rgba(15,23,42,0.12)] space-y-2.5">
        {/* Top Row: Play/Pause, Scrubber Time, Speed & Replay */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={onTogglePlay}
              aria-label={isPlaying ? "Pause demo video" : "Play demo video"}
              className="w-8 h-8 rounded-xl bg-gradient-to-b from-[#3b82f6] to-[#2563eb] text-white flex items-center justify-center shadow-[0_3px_0_0_#1e40af] active:translate-y-[2px] transition-transform shrink-0"
            >
              {isPlaying ? (
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <rect x="6" y="4" width="4" height="16" rx="1.2" />
                  <rect x="14" y="4" width="4" height="16" rx="1.2" />
                </svg>
              ) : (
                <svg className="w-3.5 h-3.5 ml-0.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5.14v13.72a1 1 0 001.52.85l11.02-6.86a1 1 0 000-1.7L9.52 4.29A1 1 0 008 5.14z" />
                </svg>
              )}
            </button>

            <div className="min-w-0">
              <p className="text-[11px] font-extrabold text-[#0f172a] truncate leading-tight">
                {activeScene.chapter}. {activeScene.shortTitle}
              </p>
              <p className="text-[10px] font-bold text-slate-500 tabular-nums">
                {formatVideoClock(elapsedMs)} / {formatVideoClock(totalMs)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onCycleSpeed}
              aria-label="Change playback speed"
              className="px-2 py-1 rounded-lg bg-[#f4f7fb] border border-slate-200 text-[10px] font-extrabold text-slate-700 hover:border-blue-300 hover:text-[#2563eb] transition-colors tabular-nums"
            >
              {speed}x
            </button>
            <button
              type="button"
              onClick={onReplay}
              aria-label="Replay from start"
              className="w-7 h-7 rounded-lg bg-[#f4f7fb] border border-slate-200 text-slate-600 hover:border-blue-300 hover:text-[#2563eb] flex items-center justify-center transition-colors"
            >
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.4}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 4v5h5M20 20v-5h-5M5.64 18.36A9 9 0 104.58 9"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Interactive Timeline Scrubber with Chapter Markers */}
        <div className="relative h-5 flex items-center">
          {/* Background Track */}
          <div className="relative w-full h-2 rounded-full bg-slate-200/90 overflow-hidden">
            {/* Played Fill */}
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#3b82f6] via-[#2563eb] to-[#1d4ed8]"
              style={{ width: `${overallPct}%` }}
            />
            {/* Chapter Divider Ticks */}
            {chapterOffsets.slice(1).map((offset, idx) => (
              <span
                key={idx}
                className="pointer-events-none absolute top-0 bottom-0 w-[2px] bg-white/90"
                style={{ left: `${offset}%` }}
              />
            ))}
          </div>

          {/* Scrubber Thumb */}
          <div
            className="pointer-events-none absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-white border-[2.5px] border-[#2563eb] shadow-md"
            style={{ left: `${overallPct}%` }}
          />

          {/* Invisible Range Input for Smooth Touch/Mouse Seeking */}
          <input
            type="range"
            min={0}
            max={totalMs}
            step={50}
            value={Math.min(totalMs, Math.round(elapsedMs))}
            onChange={(e) => onSeekMs(Number(e.target.value))}
            aria-label="Seek demo timeline"
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
        </div>

        {/* Live Subtitle / Caption Strip */}
        <p className="text-[11px] text-slate-600 font-semibold leading-relaxed bg-[#f8fafe] border border-slate-200/70 rounded-xl px-3 py-2">
          {activeScene.caption}
        </p>
      </div>

      {/* 6-Chapter Quick Jump Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
        {scenes.map((scene, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <button
              key={scene.id}
              type="button"
              onClick={() => onJumpScene(idx)}
              className={`px-2.5 py-1.5 rounded-xl text-[10px] font-extrabold border text-left truncate transition-all ${
                isCurrent
                  ? `${scene.badgeClass} shadow-sm scale-[1.02]`
                  : "bg-white/85 border-slate-200/80 text-slate-600 hover:border-blue-200 hover:text-[#2563eb]"
              }`}
            >
              <span className="opacity-70 mr-1">{scene.chapter}.</span>
              {scene.shortTitle}
            </button>
          );
        })}
      </div>
    </div>
  );
}
