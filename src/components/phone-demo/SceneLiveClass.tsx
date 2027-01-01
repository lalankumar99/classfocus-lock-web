"use client";

import { formatCountdown } from "./types";

interface SceneLiveClassProps {
  progress: number;
  secondsLeft: number;
  onAttemptSwitch?: () => void;
}

const liveMessages = [
  { user: "Aman K.", color: "bg-sky-500", text: "Sir firing angle α clear ho gaya!" },
  { user: "Priya S.", color: "bg-emerald-500", text: "Latching current vs holding current?" },
  { user: "Rohit V.", color: "bg-amber-500", text: "Voice aur board dono crystal clear hain" },
  { user: "Neha R.", color: "bg-indigo-500", text: "Unit 1 numerical next slide me hai?" },
  { user: "Saurabh", color: "bg-rose-500", text: "ClassFocus Lock ON hai — zero reels 😄" },
];

export default function SceneLiveClass({
  progress,
  secondsLeft,
  onAttemptSwitch,
}: SceneLiveClassProps) {
  // Deterministic waveform motion tied to progress (scrubbing works like real video)
  const waveShift = Math.round((progress / 100) * 64);
  const videoBarWidth = Math.min(256, 130 + Math.round((progress / 100) * 110));
  const visibleChatCount = Math.min(
    liveMessages.length,
    2 + Math.floor(progress / 24)
  );
  const isSwipingHome = progress >= 78;

  return (
    <div className="relative h-full w-full bg-[#0b1120] text-white flex flex-col justify-between">
      {/* Top Floating Active ClassFocus Status Bar */}
      <div className="px-3 pt-2 pb-1.5 flex items-center justify-between gap-2 bg-[#0f172a] border-b border-slate-800/90">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/15 border border-blue-400/35 px-2.5 py-1">
          <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
          <span className="text-[10px] font-extrabold text-sky-300">
            Lock ON
          </span>
        </div>

        <span className="text-[10px] font-bold text-emerald-300 bg-emerald-500/15 border border-emerald-400/30 px-2 py-0.5 rounded-full">
          DND Active
        </span>

        <span className="text-[11px] font-extrabold tabular-nums text-white bg-slate-800 px-2 py-0.5 rounded-lg border border-slate-700">
          {formatCountdown(secondsLeft)}
        </span>
      </div>

      {/* Realistic Live Class Video Player Frame */}
      <div className="relative bg-black border-b border-slate-800">
        <svg viewBox="0 0 280 162" className="w-full h-auto block">
          <defs>
            <linearGradient id="liveBoardBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#091124" />
              <stop offset="100%" stopColor="#162344" />
            </linearGradient>
            <linearGradient id="waveGlow" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#60a5fa" />
            </linearGradient>
          </defs>

          <rect width="280" height="162" fill="url(#liveBoardBg)" />

          {/* Oscilloscope Grid */}
          <path
            d="M0 36 H280 M0 72 H280 M0 108 H280 M56 0 V162 M112 0 V162 M168 0 V162 M224 0 V162"
            stroke="#334155"
            strokeWidth="0.6"
            opacity="0.45"
          />

          {/* Top-Left LIVE + Viewers Pill */}
          <rect x="10" y="10" width="44" height="17" rx="8.5" fill="#ef4444" />
          <circle cx="20" cy="18.5" r="2.8" fill="#ffffff" />
          <text x="27" y="21.5" fill="#ffffff" fontSize="8.5" fontWeight="bold">
            LIVE
          </text>
          <rect x="58" y="10" width="48" height="17" rx="8.5" fill="#0f172a" opacity="0.8" />
          <text x="66" y="21.5" fill="#cbd5e1" fontSize="8" fontWeight="bold">
            1.8K • HD
          </text>

          {/* Lecture Heading on Digital Board */}
          <text x="14" y="47" fill="#f8fafc" fontSize="11" fontWeight="bold">
            Power Electronics • Unit 1
          </text>
          <text x="14" y="61" fill="#93c5fd" fontSize="8.5">
            SCR V-I Curve &amp; Firing Angle (α = 45°)
          </text>

          {/* Center Axis */}
          <line
            x1="14"
            y1="106"
            x2="266"
            y2="106"
            stroke="#64748b"
            strokeWidth="1"
            strokeDasharray="4 4"
          />

          {/* Animated Moving Sine Wave */}
          <g transform={`translate(-${waveShift % 64}, 0)`}>
            <path
              d="M 0 106 Q 32 54, 64 106 T 128 106 T 192 106 T 256 106 T 320 106 T 384 106"
              fill="none"
              stroke="url(#waveGlow)"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>

          {/* Live Cursor Dot on Wave */}
          <circle cx="144" cy="86" r="4" fill="#38bdf8" />
          <circle cx="144" cy="86" r="8" fill="#38bdf8" opacity="0.22" />

          {/* Bottom YouTube-Style Progress Bar */}
          <rect x="12" y="148" width="256" height="3.5" rx="1.75" fill="#334155" />
          <rect x="12" y="148" width={videoBarWidth} height="3.5" rx="1.75" fill="#ef4444" />
          <circle cx={12 + videoBarWidth} cy="149.75" r="4" fill="#ef4444" />
        </svg>
      </div>

      {/* Lecture Info + Instructor Strip */}
      <div className="px-3.5 py-2.5 bg-[#0f172a] border-b border-slate-800/80 space-y-2">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="text-xs font-extrabold text-white truncate">
              Sem IV Electrical • SCR Full Lecture
            </h3>
            <p className="text-[10px] font-semibold text-slate-400">
              Live Batch • Notifications Muted by ClassFocus
            </p>
          </div>
          <span className="shrink-0 text-[9px] font-extrabold text-sky-300 bg-sky-500/15 border border-sky-400/30 px-2 py-0.5 rounded-full">
            1080p
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="text-[10px] font-bold bg-slate-800 text-slate-200 px-2.5 py-1 rounded-full border border-slate-700">
            PDF Notes
          </span>
          <span className="text-[10px] font-bold bg-slate-800 text-slate-200 px-2.5 py-1 rounded-full border border-slate-700">
            Doubts
          </span>
          <span className="text-[10px] font-bold bg-emerald-500/15 text-emerald-300 px-2.5 py-1 rounded-full border border-emerald-500/30">
            Focus 100%
          </span>
        </div>
      </div>

      {/* Live Scrolling Class Chat */}
      <div className="flex-1 overflow-hidden px-3.5 py-2.5 space-y-2 bg-[#0b1120]">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
            Live Class Chat
          </span>
          <span className="text-[9px] font-bold text-slate-500">
            Distracting Apps Blocked
          </span>
        </div>

        <div className="space-y-1.5">
          {liveMessages.slice(0, visibleChatCount).map((msg) => (
            <div
              key={msg.user}
              className="flex items-start gap-2 rounded-xl bg-slate-900/90 border border-slate-800/90 px-2.5 py-1.5 animate-fadeIn"
            >
              <span
                className={`w-4 h-4 rounded-full ${msg.color} text-[8px] font-extrabold text-white flex items-center justify-center shrink-0 mt-0.5`}
              >
                {msg.user[0]}
              </span>
              <p className="text-[10px] leading-snug text-slate-200">
                <span className="font-extrabold text-slate-400 mr-1">
                  {msg.user}:
                </span>
                {msg.text}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Gesture / Test Distraction Bar */}
      <div
        className={`px-3.5 py-2 bg-[#0f172a] border-t border-slate-800 transition-transform duration-300 ${
          isSwipingHome ? "-translate-y-1.5" : "translate-y-0"
        }`}
      >
        <button
          type="button"
          onClick={onAttemptSwitch}
          className="w-full py-2 px-3 rounded-xl bg-rose-500/15 border border-rose-400/35 text-rose-300 text-[10px] font-extrabold flex items-center justify-between hover:bg-rose-500/25 transition-colors"
        >
          <span>{isSwipingHome ? "Swiping out of class..." : "Test opening Instagram"}</span>
          <span>↑</span>
        </button>
      </div>
    </div>
  );
}
