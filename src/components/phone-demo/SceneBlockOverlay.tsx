"use client";

import { formatCountdown } from "./types";

interface SceneBlockOverlayProps {
  progress: number;
  secondsLeft: number;
  onReturnToClass?: () => void;
}

export default function SceneBlockOverlay({
  progress,
  secondsLeft,
  onReturnToClass,
}: SceneBlockOverlayProps) {
  const isPressingReturn = progress >= 74;

  return (
    <div className="relative h-full w-full bg-[#f4f7fb] p-3.5 flex flex-col justify-between overflow-hidden animate-fadeIn">
      {/* Subtle Top Royal-Blue Ambient Glow */}
      <div className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 w-56 h-36 rounded-full bg-blue-500/15 blur-2xl" />

      {/* Top Intercept Alert Strip */}
      <div className="relative z-10 flex items-center justify-between gap-2 rounded-2xl bg-rose-50 border border-rose-200 px-3 py-2 shadow-sm">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping shrink-0" />
          <span className="text-[10px] font-extrabold text-rose-600 truncate">
            Instagram Blocked
          </span>
        </div>
        <span className="text-[9px] font-extrabold text-[#2563eb] bg-white border border-blue-100 px-2 py-0.5 rounded-full shrink-0">
          &lt; 0.5s Guard
        </span>
      </div>

      {/* Main Centered Royal White 3D Shield Card */}
      <div className="relative z-10 flex-1 my-2.5 rounded-[26px] bg-gradient-to-b from-white via-[#fafdff] to-[#eef5ff] border-2 border-[#2563eb] p-4 shadow-[0_7px_0_0_#aec7f7,0_18px_36px_-12px_rgba(37,99,235,0.28)] flex flex-col items-center justify-between text-center">
        {/* Top Badge */}
        <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#2563eb] bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-[#2563eb]" />
          ClassFocus Lock Active
        </span>

        {/* Animated Shield + Blocked Instagram SVG */}
        <div className="relative my-1">
          <div className="absolute -inset-2 rounded-full bg-blue-500/10 blur-xl" />
          <svg viewBox="0 0 100 100" className="relative w-20 h-20">
            <defs>
              <linearGradient id="igBlockGrad" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0%" stopColor="#f59e0b" />
                <stop offset="50%" stopColor="#ec4899" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>
            </defs>
            {/* Soft Outer Ring */}
            <circle cx="50" cy="50" r="44" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="2" />
            {/* Instagram App Tile */}
            <rect x="27" y="27" width="46" height="46" rx="13" fill="url(#igBlockGrad)" opacity="0.2" />
            <rect x="31" y="31" width="38" height="38" rx="10" fill="none" stroke="url(#igBlockGrad)" strokeWidth="3.5" />
            <circle cx="50" cy="50" r="8.5" fill="none" stroke="url(#igBlockGrad)" strokeWidth="3.5" />
            <circle cx="60.5" cy="39.5" r="2.4" fill="#ec4899" />
            {/* Red Block Slash */}
            <circle cx="50" cy="50" r="35" fill="none" stroke="#ef4444" strokeWidth="4.2" />
            <line x1="25" y1="25" x2="75" y2="75" stroke="#ef4444" strokeWidth="4.6" strokeLinecap="round" />
            {/* Mini Royal Blue Lock Badge */}
            <circle cx="77" cy="77" r="13" fill="#2563eb" stroke="#ffffff" strokeWidth="2.5" />
            <path
              d="M73 77v-2a4 4 0 018 0v2m-9 0h10a1 1 0 011 1v4a1 1 0 01-1 1H72a1 1 0 01-1-1v-4a1 1 0 011-1z"
              fill="none"
              stroke="#ffffff"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Heading & Message */}
        <div className="space-y-1">
          <h3 className="text-base font-extrabold text-[#0f172a] tracking-tight">
            Stay Focused on Class!
          </h3>
          <p className="text-[11px] text-slate-600 leading-relaxed px-1">
            <strong className="text-[#0f172a]">Power Electronics</strong> is still
            running. Social media stays locked until your session ends.
          </p>
        </div>

        {/* Countdown + Daily Focus Quote */}
        <div className="w-full space-y-2">
          <div className="rounded-2xl bg-white border border-blue-100 px-3.5 py-2 flex items-center justify-between shadow-sm">
            <span className="text-[10px] font-bold text-slate-500">
              Class Time Left
            </span>
            <span className="text-xs font-extrabold text-[#2563eb] tabular-nums">
              {formatCountdown(secondsLeft)}
            </span>
          </div>

          <p className="text-[10px] italic font-semibold text-slate-500 px-1">
            &ldquo;One focused hour beats five distracted ones.&rdquo;
          </p>
        </div>

        {/* Return to Study App Button (Positioned at y≈81% for finger tap) */}
        <button
          type="button"
          onClick={onReturnToClass}
          className={`btn-blue-3d w-full py-3 px-4 text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-transform duration-150 ${
            isPressingReturn ? "translate-y-[3px] brightness-110" : ""
          }`}
        >
          <span>
            {isPressingReturn ? "Returning to Study App..." : "Return to Study App"}
          </span>
          <span>→</span>
        </button>
      </div>

      {/* Bottom Safety Reassurance */}
      <div className="relative z-10 flex items-center justify-center gap-1.5 text-[10px] font-bold text-emerald-700">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
        <span>Urgent incoming phone calls remain allowed</span>
      </div>
    </div>
  );
}
