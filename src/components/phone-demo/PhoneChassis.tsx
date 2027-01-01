"use client";

import type { ReactNode } from "react";
import type { TapTarget } from "./types";

interface PhoneChassisProps {
  statusTheme: "light" | "dark";
  sceneProgress: number;
  tap?: TapTarget;
  isPlaying: boolean;
  clockLabel?: string;
  children: ReactNode;
}

export default function PhoneChassis({
  statusTheme,
  sceneProgress,
  tap,
  isPlaying,
  clockLabel = "08:02",
  children,
}: PhoneChassisProps) {
  const isDarkStatus = statusTheme === "dark";

  const showTap =
    Boolean(tap) &&
    sceneProgress >= (tap?.startPct ?? 101) &&
    sceneProgress <= (tap?.endPct ?? -1);

  return (
    <div className="relative mx-auto w-full max-w-[306px] select-none">
      {/* Ambient 3D Halo behind phone */}
      <div className="absolute -inset-3 rounded-[52px] bg-gradient-to-tr from-blue-600/20 via-sky-400/15 to-indigo-500/20 blur-2xl pointer-events-none" />

      {/* Realistic Left Hardware Buttons (Volume Up / Down) */}
      <div className="hidden sm:block absolute -left-[4px] top-[104px] w-[4px] h-10 rounded-l-md bg-gradient-to-b from-slate-500 via-slate-700 to-slate-800 shadow-sm" />
      <div className="hidden sm:block absolute -left-[4px] top-[154px] w-[4px] h-10 rounded-l-md bg-gradient-to-b from-slate-500 via-slate-700 to-slate-800 shadow-sm" />

      {/* Realistic Right Hardware Button (Power) */}
      <div className="hidden sm:block absolute -right-[4px] top-[128px] w-[4px] h-14 rounded-r-md bg-gradient-to-b from-slate-500 via-slate-700 to-slate-800 shadow-sm" />

      {/* Outer Titanium-Matte 3D Chassis */}
      <div className="relative w-full h-[584px] rounded-[44px] p-[10px] bg-gradient-to-b from-[#334155] via-[#0f172a] to-[#1e293b] border border-slate-600/70 shadow-[0_28px_60px_-14px_rgba(15,23,42,0.52),0_7px_0_0_#334155,inset_0_1.5px_1.5px_rgba(255,255,255,0.34)]">
        {/* Subtle Glass Bezel Specular Highlight */}
        <div className="pointer-events-none absolute inset-[2px] rounded-[42px] border border-white/10" />

        {/* Inner Display Viewport */}
        <div className="relative w-full h-full rounded-[34px] overflow-hidden bg-[#0b1120] flex flex-col">
          {/* Top Earpiece Speaker Slit */}
          <div className="pointer-events-none absolute top-[5px] left-1/2 -translate-x-1/2 z-40 w-14 h-[3px] rounded-full bg-slate-900/75" />

          {/* Android Status Bar + Punch-Hole Camera */}
          <div
            className={`relative z-30 h-9 px-5 pt-1 flex items-center justify-between text-[11px] font-bold transition-colors duration-300 ${
              isDarkStatus
                ? "text-white bg-gradient-to-b from-black/50 to-transparent"
                : "text-[#0f172a] bg-white/85 backdrop-blur-md border-b border-slate-200/70"
            }`}
          >
            <span className="tabular-nums tracking-tight">{clockLabel}</span>

            {/* Realistic Punch-Hole Selfie Lens */}
            <div className="w-4 h-4 rounded-full bg-[#020617] ring-[1.5px] ring-slate-700/80 flex items-center justify-center shadow-inner">
              <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-br from-blue-400/60 to-indigo-950" />
            </div>

            {/* Signal, 5G & Battery Icons */}
            <div className="flex items-center gap-1.5 text-[10px]">
              {/* Signal Bars */}
              <svg className="w-3 h-3" viewBox="0 0 16 16" fill="currentColor">
                <rect x="1" y="10" width="2.5" height="5" rx="0.8" />
                <rect x="5" y="7.5" width="2.5" height="7.5" rx="0.8" />
                <rect x="9" y="4.5" width="2.5" height="10.5" rx="0.8" />
                <rect x="13" y="2" width="2.5" height="13" rx="0.8" opacity="0.45" />
              </svg>
              <span
                className={`font-extrabold ${
                  isDarkStatus ? "text-sky-300" : "text-[#2563eb]"
                }`}
              >
                5G
              </span>
              {/* Battery Pill */}
              <div
                className={`w-5 h-2.5 rounded-[3px] border p-[1px] flex items-center ${
                  isDarkStatus ? "border-white/75" : "border-slate-700"
                }`}
              >
                <div className="w-3.5 h-full rounded-[1px] bg-emerald-400" />
              </div>
            </div>
          </div>

          {/* Active Scene Screen Content */}
          <div className="relative flex-1 overflow-hidden">{children}</div>

          {/* Realistic Animated Finger-Tap Touch Indicator */}
          {showTap && tap && (
            <div
              className="pointer-events-none absolute z-40 -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${tap.x}%`, top: `${tap.y}%` }}
            >
              {/* Expanding Touch Ripple Ring */}
              <span className="absolute -inset-3 rounded-full border-2 border-sky-400/90 bg-sky-400/20 animate-ping" />
              {/* Tactile Touch Dot */}
              <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-white/95 border-2 border-[#2563eb] shadow-[0_6px_18px_rgba(37,99,235,0.45)]">
                <span className="h-2.5 w-2.5 rounded-full bg-[#2563eb]" />
              </span>
              {tap.label && (
                <span className="absolute left-1/2 top-8 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#0f172a]/90 px-2.5 py-0.5 text-[10px] font-extrabold text-white shadow-md">
                  {tap.label}
                </span>
              )}
            </div>
          )}

          {/* Paused Overlay Pill */}
          {!isPlaying && (
            <div className="pointer-events-none absolute top-11 right-3 z-40 rounded-full bg-black/65 backdrop-blur-md px-2.5 py-1 text-[10px] font-extrabold text-white border border-white/15">
              PAUSED
            </div>
          )}

          {/* Bottom Android Gesture Navigation Bar */}
          <div
            className={`relative z-30 h-5 flex items-center justify-center transition-colors duration-300 ${
              isDarkStatus ? "bg-black/40" : "bg-white/90"
            }`}
          >
            <div
              className={`w-24 h-1 rounded-full ${
                isDarkStatus ? "bg-white/45" : "bg-slate-300"
              }`}
            />
          </div>

          {/* Subtle Diagonal Glass Reflection */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.08] via-transparent to-transparent" />
        </div>
      </div>
    </div>
  );
}
