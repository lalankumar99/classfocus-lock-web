"use client";

interface SceneAppSwitchProps {
  progress: number;
  onTriggerBlock?: () => void;
}

const drawerApps = [
  { name: "YouTube", icon: "▶", bg: "from-red-500 to-rose-600", blocked: false },
  { name: "PW Live", icon: "PW", bg: "from-slate-800 to-slate-950", blocked: false },
  { name: "Notes", icon: "N", bg: "from-amber-400 to-orange-500", blocked: false },
  { name: "Zoom", icon: "Z", bg: "from-sky-400 to-blue-600", blocked: false },
  { name: "Chrome", icon: "C", bg: "from-blue-500 to-emerald-500", blocked: false },
  { name: "Files", icon: "F", bg: "from-indigo-500 to-blue-600", blocked: false },
  {
    name: "Instagram",
    icon: "IG",
    bg: "from-amber-400 via-pink-500 to-purple-600",
    blocked: true,
  },
  { name: "Facebook", icon: "f", bg: "from-blue-600 to-blue-800", blocked: true },
];

export default function SceneAppSwitch({
  progress,
  onTriggerBlock,
}: SceneAppSwitchProps) {
  const isTappingIg = progress >= 26 && progress < 56;
  const isIgOpening = progress >= 56;
  const isIntercepting = progress >= 82;

  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-b from-[#0b1530] via-[#101c3a] to-[#090f1f] text-white">
      {/* LAYER 1: Android App Grid (Visible while user taps Instagram) */}
      <div
        className={`h-full w-full p-4 flex flex-col justify-between transition-all duration-300 ${
          isIgOpening ? "scale-95 opacity-0" : "scale-100 opacity-100"
        }`}
      >
        {/* Active Class Guard Top Pill */}
        <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 px-3 py-2 flex items-center justify-between">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse shrink-0" />
            <span className="text-[10px] font-extrabold text-sky-200 truncate">
              ClassFocus Guard Active
            </span>
          </div>
          <span className="text-[9px] font-bold text-rose-300 bg-rose-500/20 border border-rose-400/30 px-2 py-0.5 rounded-full shrink-0">
            Socials Locked
          </span>
        </div>

        {/* Fake Android Search Bar */}
        <div className="rounded-2xl bg-white/10 border border-white/15 px-3.5 py-2.5 flex items-center justify-between text-[11px] text-slate-300">
          <span>Search apps...</span>
          <span className="text-[10px] font-bold text-slate-400">
            Distraction Test
          </span>
        </div>

        {/* 4x2 App Grid (Instagram positioned at x≈74%, y≈54% for finger tap) */}
        <div className="grid grid-cols-4 gap-y-5 gap-x-2.5 py-4">
          {drawerApps.map((app) => {
            const isIg = app.name === "Instagram";
            return (
              <button
                key={app.name}
                type="button"
                onClick={isIg ? onTriggerBlock : undefined}
                className={`flex flex-col items-center gap-1.5 transition-transform duration-150 ${
                  isIg && isTappingIg ? "scale-90" : "scale-100"
                }`}
              >
                <div className="relative">
                  <div
                    className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${app.bg} flex items-center justify-center text-xs font-extrabold text-white shadow-lg border ${
                      isIg && isTappingIg
                        ? "border-white ring-4 ring-pink-400/45"
                        : "border-white/20"
                    }`}
                  >
                    {isIg ? (
                      <svg
                        viewBox="0 0 24 24"
                        className="w-6 h-6 text-white"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <rect x="3" y="3" width="18" height="18" rx="5" />
                        <circle cx="12" cy="12" r="4" />
                        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                      </svg>
                    ) : (
                      app.icon
                    )}
                  </div>
                  {app.blocked && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 border border-[#0f172a] text-[8px] font-extrabold text-white flex items-center justify-center">
                      ✕
                    </span>
                  )}
                </div>
                <span
                  className={`text-[9px] font-semibold truncate max-w-[56px] ${
                    isIg ? "text-pink-200 font-extrabold" : "text-slate-300"
                  }`}
                >
                  {app.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Bottom Hint */}
        <div className="rounded-2xl bg-slate-900/75 border border-slate-700/80 px-3 py-2.5 text-center">
          <p className="text-[10px] font-bold text-slate-300">
            {isTappingIg
              ? "Opening Instagram..."
              : "User leaves class and tries opening Instagram"}
          </p>
        </div>
      </div>

      {/* LAYER 2: Instagram Flash Launch (0.4s realistic splash + feed glimpse) */}
      {isIgOpening && (
        <div className="absolute inset-0 z-20 bg-[#0b0b0f] flex flex-col justify-between p-4 animate-fadeIn">
          {/* Instagram Top Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <span className="text-base font-extrabold tracking-tight bg-gradient-to-r from-amber-300 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              Instagram
            </span>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className="w-5 h-5 rounded-full bg-white/10 inline-block" />
              <span className="w-5 h-5 rounded-full bg-white/10 inline-block" />
            </div>
          </div>

          {/* Stories Row */}
          <div className="flex items-center gap-2.5 py-2 overflow-hidden">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="flex flex-col items-center gap-1 shrink-0">
                <div className="w-12 h-12 rounded-full p-[2px] bg-gradient-to-tr from-amber-400 via-pink-500 to-purple-600">
                  <div className="w-full h-full rounded-full bg-slate-800 border-2 border-[#0b0b0f]" />
                </div>
                <div className="w-9 h-1.5 rounded-full bg-white/15" />
              </div>
            ))}
          </div>

          {/* Reels / Post Skeleton */}
          <div className="flex-1 rounded-2xl bg-gradient-to-b from-slate-800/80 to-slate-900 border border-white/10 p-3 flex flex-col justify-between my-1">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-pink-500/30" />
              <div className="space-y-1">
                <div className="w-20 h-2 rounded-full bg-white/25" />
                <div className="w-12 h-1.5 rounded-full bg-white/10" />
              </div>
            </div>
            <div className="flex items-center justify-center">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-400 via-pink-500 to-purple-600 flex items-center justify-center shadow-lg opacity-85">
                <svg
                  viewBox="0 0 24 24"
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                </svg>
              </div>
            </div>
            <div className="space-y-1.5">
              <div className="w-3/4 h-2 rounded-full bg-white/20" />
              <div className="w-1/2 h-2 rounded-full bg-white/10" />
            </div>
          </div>

          {/* Instant Detection Scanner Overlay (82%–100%) */}
          {isIntercepting && (
            <div className="absolute inset-0 z-30 bg-rose-950/75 backdrop-blur-sm flex flex-col items-center justify-center p-5 text-center space-y-3 animate-fadeIn">
              <div className="w-14 h-14 rounded-2xl bg-rose-500 text-white flex items-center justify-center shadow-[0_0_30px_rgba(244,63,94,0.65)] animate-pulse">
                <svg
                  className="w-8 h-8"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 9v2m0 4h.01M5.07 19h13.86c1.54 0 2.5-1.67 1.73-3L13.73 4c-.77-1.33-2.69-1.33-3.46 0L3.34 16c-.77 1.33.19 3 1.73 3z"
                  />
                </svg>
              </div>
              <div className="space-y-1">
                <span className="inline-block rounded-full bg-rose-500/30 border border-rose-300/40 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-rose-200">
                  Detected in 0.4s
                </span>
                <p className="text-sm font-extrabold text-white">
                  Instagram Blocked!
                </p>
                <p className="text-[10px] font-semibold text-rose-200/90">
                  Launching ClassFocus Lock Shield...
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
