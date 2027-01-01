"use client";

import { formatCountdown } from "./types";

interface SceneAutoResumeProps {
  progress: number;
  secondsLeft: number;
  onReplay?: () => void;
}

export default function SceneAutoResume({
  progress,
  secondsLeft,
  onReplay,
}: SceneAutoResumeProps) {
  // Smooth focus progress advancing from 72% to 84%
  const focusPct = Math.min(84, Math.round(72 + (progress / 100) * 12));
  const toastSettled = progress >= 10;

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#f4f7fb] p-3.5 flex flex-col justify-between animate-fadeIn">
      {/* Subtle Top Royal-Blue Glow */}
      <div className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 w-56 h-32 rounded-full bg-emerald-400/15 blur-2xl" />

      {/* Top Auto-Resume Success Toast */}
      <div
        className={`relative z-10 rounded-2xl bg-emerald-50 border border-emerald-200 p-3 flex items-center gap-2.5 shadow-sm transition-all duration-300 ${
          toastSettled ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0"
        }`}
      >
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 text-white flex items-center justify-center shrink-0 shadow-sm">
          <svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.6}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <div className="leading-tight min-w-0">
          <p className="text-xs font-extrabold text-emerald-900 truncate">
            Call Ended • Lock Resumed
          </p>
          <p className="text-[10px] font-semibold text-emerald-700 truncate">
            Returned straight to your live class
          </p>
        </div>
      </div>

      {/* Main Royal White 3D Restored Session Card */}
      <div className="relative z-10 flex-1 my-2.5 rounded-[24px] bg-gradient-to-b from-white via-[#fafdff] to-[#eff5ff] border border-blue-200 p-4 shadow-[0_6px_0_0_#c6d9f7,0_14px_28px_-10px_rgba(37,99,235,0.2)] flex flex-col justify-between">
        {/* Session Header */}
        <div className="flex items-start justify-between gap-2">
          <div className="space-y-1 min-w-0">
            <span className="inline-flex items-center gap-1.5 text-[9px] font-extrabold uppercase tracking-wider text-[#2563eb] bg-blue-50 border border-blue-100 px-2.5 py-0.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2563eb] animate-pulse" />
              Focus Restored
            </span>
            <h3 className="text-base font-extrabold text-[#0f172a] leading-tight truncate">
              Power Electronics
            </h3>
            <p className="text-[10px] font-semibold text-slate-500">
              YouTube Live • DND Guard ON
            </p>
          </div>
          <span className="shrink-0 rounded-xl bg-[#0f172a] text-white text-[11px] font-extrabold tabular-nums px-2.5 py-1.5 shadow-sm">
            {formatCountdown(secondsLeft)}
          </span>
        </div>

        {/* Mini Resumed Live Lecture Thumbnail */}
        <div className="rounded-2xl overflow-hidden bg-[#0f172a] border border-slate-800 shadow-inner">
          <svg viewBox="0 0 260 72" className="w-full h-auto block">
            <rect width="260" height="72" fill="#0f172a" />
            <path
              d="M0 24 H260 M0 48 H260 M65 0 V72 M130 0 V72 M195 0 V72"
              stroke="#334155"
              strokeWidth="0.6"
              opacity="0.4"
            />
            <rect x="10" y="9" width="38" height="14" rx="7" fill="#ef4444" />
            <text x="19" y="19" fill="#ffffff" fontSize="7.5" fontWeight="bold">
              LIVE
            </text>
            <path
              d="M 14 48 Q 44 18, 74 48 T 134 48 T 194 48 T 250 48"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <text x="56" y="19" fill="#e2e8f0" fontSize="9" fontWeight="bold">
              SCR Commutation — Resumed
            </text>
          </svg>
        </div>

        {/* Advancing Focus Progress Bar */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-extrabold">
            <span className="text-slate-600">Session Progress</span>
            <span className="text-[#2563eb] tabular-nums">{focusPct}%</span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-slate-200/80 overflow-hidden p-[1px]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#3b82f6] via-[#2563eb] to-[#1d4ed8] transition-all duration-150"
              style={{ width: `${focusPct}%` }}
            />
          </div>
        </div>

        {/* 3-Column Live Session Stats */}
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="rounded-xl bg-white border border-slate-200/90 py-2 px-1 shadow-sm">
            <p className="text-sm font-extrabold text-[#0f172a]">14</p>
            <p className="text-[9px] font-bold text-slate-500">Alerts Muted</p>
          </div>
          <div className="rounded-xl bg-rose-50/70 border border-rose-200/80 py-2 px-1">
            <p className="text-sm font-extrabold text-rose-600">1</p>
            <p className="text-[9px] font-bold text-rose-600">IG Blocked</p>
          </div>
          <div className="rounded-xl bg-emerald-50/70 border border-emerald-200/80 py-2 px-1">
            <p className="text-sm font-extrabold text-emerald-700">1</p>
            <p className="text-[9px] font-bold text-emerald-700">Call Allowed</p>
          </div>
        </div>
      </div>

      {/* Bottom Status Footer */}
      <div className="relative z-10 flex items-center justify-between px-1 text-[10px] font-bold text-slate-500">
        <span>Protected until 09:00 PM</span>
        {onReplay && (
          <button
            type="button"
            onClick={onReplay}
            className="text-[#2563eb] font-extrabold hover:underline"
          >
            Replay ↻
          </button>
        )}
      </div>
    </div>
  );
}
