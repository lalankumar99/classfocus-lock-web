"use client";

import { useState, useEffect } from "react";

type SceneId = "class" | "instagram" | "call" | "resume";

interface SceneMeta {
  id: SceneId;
  label: string;
  shortTitle: string;
  caption: string;
  durationMs: number;
  badgeColor: string;
}

const SCENES: SceneMeta[] = [
  {
    id: "class",
    label: "01. Live Class",
    shortTitle: "Study App Locked",
    caption: "YouTube / Coaching App runs smoothly while ClassFocus Lock guards your focus.",
    durationMs: 4200,
    badgeColor: "bg-blue-50 text-[#2563eb] border-blue-200",
  },
  {
    id: "instagram",
    label: "02. Instagram Block",
    shortTitle: "Distraction Blocked",
    caption: "Trying to open Instagram? ClassFocus Lock intercepts it in under 0.5 seconds.",
    durationMs: 4500,
    badgeColor: "bg-rose-50 text-rose-600 border-rose-200",
  },
  {
    id: "call",
    label: "03. Call Allowed",
    shortTitle: "Incoming Call Exception",
    caption: "Urgent phone calls always ring and connect normally—zero missed calls.",
    durationMs: 4200,
    badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  {
    id: "resume",
    label: "04. Auto-Resume",
    shortTitle: "Focus Restored",
    caption: "As soon as the call ends, ClassFocus Lock brings you straight back to class.",
    durationMs: 3800,
    badgeColor: "bg-indigo-50 text-indigo-600 border-indigo-200",
  },
];

export default function PhoneLiveDemo() {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(2538); // 42:18

  const activeScene = SCENES[sceneIndex];

  // Auto-play video-like timeline
  useEffect(() => {
    if (!isPlaying) return;

    const stepMs = 50;
    const totalMs = activeScene.durationMs;

    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + (stepMs / totalMs) * 100;
        if (next >= 100) {
          setSceneIndex((idx) => (idx + 1) % SCENES.length);
          return 0;
        }
        return next;
      });
    }, stepMs);

    return () => clearInterval(interval);
  }, [isPlaying, sceneIndex, activeScene.durationMs]);

  // Live ticking class countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((s) => (s > 60 ? s - 1 : 2538));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (totalSec: number) => {
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const jumpToScene = (idx: number) => {
    setSceneIndex(idx);
    setProgress(0);
  };

  return (
    <div id="live-demo" className="flex flex-col items-center space-y-5">
      {/* Top Interactive Video Bar */}
      <div className="w-full max-w-[340px] flex items-center justify-between gap-2 bg-white/90 backdrop-blur-md border border-slate-200/90 rounded-2xl px-3.5 py-2 shadow-sm">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse shrink-0" />
          <span className="text-xs font-extrabold text-[#0f172a] truncate">
            {activeScene.shortTitle}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setIsPlaying((p) => !p)}
          className="text-[11px] font-bold px-2.5 py-1 rounded-xl bg-[#f4f7fb] border border-slate-200 text-slate-700 hover:text-[#2563eb] hover:border-blue-200 transition-colors shrink-0"
        >
          {isPlaying ? "⏸ Pause" : "▶ Play"}
        </button>
      </div>

      {/* Realistic 3D Smartphone Frame */}
      <div className="relative group">
        {/* Ambient 3D Glow behind phone */}
        <div className="absolute -inset-4 bg-gradient-to-tr from-blue-500/20 via-indigo-400/15 to-cyan-400/20 rounded-[56px] blur-2xl opacity-80 pointer-events-none" />

        {/* Side Hardware Buttons (Volume + Power) */}
        <div className="absolute -left-[5px] top-24 w-[4px] h-10 bg-slate-700 rounded-l-md shadow-sm" />
        <div className="absolute -left-[5px] top-36 w-[4px] h-10 bg-slate-700 rounded-l-md shadow-sm" />
        <div className="absolute -right-[5px] top-28 w-[4px] h-14 bg-slate-700 rounded-r-md shadow-sm" />

        {/* Phone Outer Chassis */}
        <div className="relative w-[300px] sm:w-[320px] h-[610px] rounded-[44px] bg-gradient-to-b from-[#1e293b] via-[#0f172a] to-[#1e293b] p-[11px] shadow-[0_28px_60px_-16px_rgba(15,23,42,0.45),0_8px_0_0_#334155,inset_0_1px_1px_rgba(255,255,255,0.28)] border border-slate-700/80 transition-transform duration-300 group-hover:-translate-y-1">
          {/* Inner Screen */}
          <div className="relative w-full h-full rounded-[34px] bg-[#f4f7fb] overflow-hidden flex flex-col border border-slate-900/20">
            {/* Punch-Hole Camera + Android Status Bar */}
            <div className="relative z-30 h-9 px-5 flex items-center justify-between text-[11px] font-bold text-[#0f172a] bg-white/80 backdrop-blur-md border-b border-slate-200/60">
              <span>08:15</span>
              {/* Punch-hole camera */}
              <div className="w-3.5 h-3.5 rounded-full bg-[#0f172a] ring-2 ring-slate-300/60 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-950" />
              </div>
              <div className="flex items-center gap-1.5 text-[10px]">
                <span className="font-extrabold text-[#2563eb]">5G</span>
                <div className="w-5 h-2.5 rounded-[3px] border border-slate-700 p-[1px] flex items-center">
                  <div className="w-3.5 h-full bg-emerald-500 rounded-[1px]" />
                </div>
              </div>
            </div>

            {/* Video Timeline Progress Segments */}
            <div className="relative z-30 px-3 pt-2 pb-1 bg-white/70 flex gap-1.5">
              {SCENES.map((scene, idx) => (
                <button
                  key={scene.id}
                  type="button"
                  aria-label={scene.label}
                  onClick={() => jumpToScene(idx)}
                  className="flex-1 h-1.5 rounded-full bg-slate-200 overflow-hidden cursor-pointer"
                >
                  <div
                    className="h-full bg-[#2563eb] transition-all duration-75"
                    style={{
                      width:
                        idx < sceneIndex
                          ? "100%"
                          : idx === sceneIndex
                          ? `${progress}%`
                          : "0%",
                    }}
                  />
                </button>
              ))}
            </div>

            {/* SCREEN CONTENT AREA */}
            <div className="relative flex-1 overflow-hidden p-3.5 flex flex-col justify-between">
              {/* SCENE 1: LIVE CLASS RUNNING */}
              {activeScene.id === "class" && (
                <div className="h-full flex flex-col justify-between space-y-3 animate-fadeIn">
                  {/* Active Lock Pill */}
                  <div className="flex items-center justify-between bg-white border border-blue-100 rounded-2xl px-3 py-2 shadow-sm">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#2563eb] animate-pulse" />
                      <span className="text-[11px] font-extrabold text-[#2563eb]">
                        ClassFocus Lock ON
                      </span>
                    </div>
                    <span className="text-[11px] font-extrabold text-[#0f172a] tabular-nums">
                      {formatTime(secondsLeft)}
                    </span>
                  </div>

                  {/* Animated SVG Live Class Player */}
                  <div className="rounded-2xl overflow-hidden bg-[#0f172a] border border-slate-800 shadow-md">
                    <svg viewBox="0 0 280 155" className="w-full h-auto block">
                      <defs>
                        <linearGradient id="boardGrad" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#0f172a" />
                          <stop offset="100%" stopColor="#1e293b" />
                        </linearGradient>
                      </defs>
                      <rect width="280" height="155" fill="url(#boardGrad)" />
                      {/* Grid lines */}
                      <path
                        d="M0 35 H280 M0 70 H280 M0 105 H280 M70 0 V155 M140 0 V155 M210 0 V155"
                        stroke="#334155"
                        strokeWidth="0.6"
                        opacity="0.45"
                      />
                      {/* Live Badge */}
                      <rect x="12" y="12" width="46" height="18" rx="9" fill="#ef4444" />
                      <circle cx="22" cy="21" r="3" fill="#ffffff" />
                      <text x="29" y="24" fill="#ffffff" fontSize="9" fontWeight="bold">
                        LIVE
                      </text>
                      {/* Sine Wave / Electrical Diagram */}
                      <path
                        d="M 24 95 Q 55 35, 86 95 T 148 95 T 210 95 T 256 95"
                        fill="none"
                        stroke="#38bdf8"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                      <line x1="20" y1="95" x2="260" y2="95" stroke="#64748b" strokeWidth="1" strokeDasharray="4 4" />
                      <text x="24" y="54" fill="#e2e8f0" fontSize="11" fontWeight="bold">
                        Power Electronics • Unit 1
                      </text>
                      <text x="24" y="128" fill="#94a3b8" fontSize="9">
                        SCR Characteristics &amp; Firing Angle
                      </text>
                      {/* Play progress bar */}
                      <rect x="12" y="142" width="256" height="4" rx="2" fill="#334155" />
                      <rect x="12" y="142" width="185" height="4" rx="2" fill="#ef4444" />
                    </svg>
                  </div>

                  {/* Study Notes Card */}
                  <div className="bg-white border border-slate-200/80 rounded-2xl p-3 shadow-sm space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-[#0f172a]">
                        Live Lecture Notes
                      </span>
                      <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                        DND Active
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      <div className="h-2 w-11/12 bg-slate-100 rounded-full" />
                      <div className="h-2 w-4/5 bg-slate-100 rounded-full" />
                      <div className="h-2 w-3/5 bg-blue-100 rounded-full" />
                    </div>
                  </div>

                  {/* Interactive Bottom Action */}
                  <button
                    type="button"
                    onClick={() => jumpToScene(1)}
                    className="w-full py-2.5 px-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-600 text-xs font-extrabold flex items-center justify-center gap-2 hover:bg-rose-100 transition-colors"
                  >
                    <span>Tap to test opening Instagram</span>
                    <span>→</span>
                  </button>
                </div>
              )}

              {/* SCENE 2: INSTAGRAM BLOCKED INTERCEPT */}
              {activeScene.id === "instagram" && (
                <div className="h-full flex flex-col justify-between space-y-3">
                  {/* Top Alert */}
                  <div className="flex items-center justify-center gap-2 bg-rose-50 border border-rose-200 rounded-2xl py-2 px-3">
                    <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                    <span className="text-[11px] font-extrabold text-rose-600">
                      Instagram Launch Detected!
                    </span>
                  </div>

                  {/* Main 3D White Lock Overlay Card */}
                  <div className="flex-1 bg-white border-2 border-[#2563eb] rounded-3xl p-4 shadow-[0_8px_0_0_#bfdbfe,0_16px_30px_-10px_rgba(37,99,235,0.25)] flex flex-col items-center justify-center text-center space-y-3.5">
                    {/* SVG Blocked Instagram + Shield */}
                    <div className="relative">
                      <svg viewBox="0 0 88 88" className="w-20 h-20">
                        <defs>
                          <linearGradient id="igGrad" x1="0" y1="1" x2="1" y2="0">
                            <stop offset="0%" stopColor="#f59e0b" />
                            <stop offset="50%" stopColor="#ec4899" />
                            <stop offset="100%" stopColor="#8b5cf6" />
                          </linearGradient>
                        </defs>
                        <rect x="12" y="12" width="64" height="64" rx="18" fill="url(#igGrad)" opacity="0.22" />
                        <rect x="22" y="22" width="44" height="44" rx="12" fill="none" stroke="url(#igGrad)" strokeWidth="4" />
                        <circle cx="44" cy="44" r="10" fill="none" stroke="url(#igGrad)" strokeWidth="4" />
                        <circle cx="56" cy="32" r="2.8" fill="#ec4899" />
                        {/* Red Slash Block */}
                        <circle cx="44" cy="44" r="36" fill="none" stroke="#ef4444" strokeWidth="4.5" />
                        <line x1="20" y1="20" x2="68" y2="68" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" />
                      </svg>
                    </div>

                    <div className="space-y-1">
                      <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full">
                        Social Media Blocked
                      </span>
                      <h3 className="text-base font-extrabold text-[#0f172a]">
                        Instagram is Locked
                      </h3>
                      <p className="text-[11px] text-slate-500 leading-relaxed">
                        Your <strong className="text-[#0f172a]">Power Electronics</strong> class is still running. Stay focused!
                      </p>
                    </div>

                    <div className="w-full bg-[#f4f7fb] border border-slate-200 rounded-2xl py-2 px-3 flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-500">Time Left</span>
                      <span className="font-extrabold text-[#2563eb] tabular-nums">
                        {formatTime(secondsLeft)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => jumpToScene(0)}
                      className="btn-blue-3d w-full py-2.5 text-xs font-extrabold"
                    >
                      Return to Study App
                    </button>
                  </div>
                </div>
              )}

              {/* SCENE 3: INCOMING PHONE CALL ALLOWED */}
              {activeScene.id === "call" && (
                <div className="h-full rounded-3xl bg-gradient-to-b from-[#0f172a] via-[#1e293b] to-[#0f172a] p-5 text-white flex flex-col justify-between items-center text-center shadow-inner">
                  <div className="space-y-2 w-full">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-emerald-300 bg-emerald-500/15 border border-emerald-400/30 px-3 py-1 rounded-full">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Incoming Call Exception
                    </span>
                    <p className="text-xs text-slate-400 pt-1">
                      ClassFocus Lock paused for call
                    </p>
                  </div>

                  {/* Caller Avatar with Pulse Ring */}
                  <div className="space-y-3 flex flex-col items-center">
                    <div className="relative flex items-center justify-center">
                      <div className="absolute w-24 h-24 rounded-full bg-emerald-500/20 animate-ping" />
                      <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center text-2xl font-extrabold shadow-lg">
                        H
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-extrabold tracking-tight">
                        Home (Urgent)
                      </h3>
                      <p className="text-xs text-slate-300 mt-0.5">
                        Mobile • Incoming Call...
                      </p>
                    </div>
                  </div>

                  {/* Accept / Decline Buttons */}
                  <div className="w-full flex items-center justify-around pb-2">
                    <button
                      type="button"
                      onClick={() => jumpToScene(3)}
                      className="flex flex-col items-center gap-1.5"
                    >
                      <span className="w-13 h-13 w-12 h-12 rounded-full bg-rose-500 flex items-center justify-center shadow-lg shadow-rose-500/30">
                        <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </span>
                      <span className="text-[10px] font-bold text-slate-300">Decline</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => jumpToScene(3)}
                      className="flex flex-col items-center gap-1.5"
                    >
                      <span className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/40 animate-bounce">
                        <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                      </span>
                      <span className="text-[10px] font-bold text-emerald-300">Accept</span>
                    </button>
                  </div>
                </div>
              )}

              {/* SCENE 4: AUTO-RESUME BACK TO CLASS */}
              {activeScene.id === "resume" && (
                <div className="h-full flex flex-col justify-between space-y-3">
                  <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3 flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-emerald-500 text-white flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div className="leading-tight">
                      <p className="text-xs font-extrabold text-emerald-800">
                        Call Ended • Lock Resumed
                      </p>
                      <p className="text-[10px] font-semibold text-emerald-600">
                        Returned straight to Study App
                      </p>
                    </div>
                  </div>

                  <div className="flex-1 bg-white border border-blue-100 rounded-3xl p-4 shadow-sm flex flex-col justify-between">
                    <div className="space-y-2">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#2563eb] bg-blue-50 px-2.5 py-1 rounded-full">
                        Session Protected
                      </span>
                      <h3 className="text-lg font-extrabold text-[#0f172a]">
                        Power Electronics — Live
                      </h3>
                      <p className="text-xs text-slate-500">
                        Social media &amp; distracting notifications remain muted until 09:00 PM.
                      </p>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-bold">
                        <span className="text-slate-500">Focus Progress</span>
                        <span className="text-[#2563eb]">74%</span>
                      </div>
                      <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className="w-[74%] h-full bg-gradient-to-r from-[#3b82f6] to-[#2563eb] rounded-full" />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-center">
                      <div className="bg-[#f4f7fb] rounded-xl p-2">
                        <p className="text-xs font-extrabold text-[#0f172a]">12</p>
                        <p className="text-[10px] font-semibold text-slate-500">Alerts Muted</p>
                      </div>
                      <div className="bg-[#f4f7fb] rounded-xl p-2">
                        <p className="text-xs font-extrabold text-rose-600">1</p>
                        <p className="text-[10px] font-semibold text-slate-500">IG Blocked</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Android Gesture Pill */}
            <div className="h-6 bg-white/80 flex items-center justify-center">
              <div className="w-24 h-1 rounded-full bg-slate-300" />
            </div>
          </div>
        </div>
      </div>

      {/* Scene Switcher Pills + Caption */}
      <div className="w-full max-w-[360px] space-y-2.5">
        <div className="grid grid-cols-2 gap-2">
          {SCENES.map((scene, idx) => (
            <button
              key={scene.id}
              type="button"
              onClick={() => jumpToScene(idx)}
              className={`px-3 py-2 rounded-xl text-[11px] font-extrabold border transition-all text-left ${
                idx === sceneIndex
                  ? `${scene.badgeColor} shadow-sm scale-[1.01]`
                  : "bg-white/80 border-slate-200/80 text-slate-600 hover:border-blue-200"
              }`}
            >
              {scene.label}
            </button>
          ))}
        </div>
        <p className="text-xs text-center text-slate-500 font-medium leading-relaxed px-2">
          {activeScene.caption}
        </p>
      </div>
    </div>
  );
}
