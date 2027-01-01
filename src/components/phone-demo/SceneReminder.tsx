"use client";

interface SceneReminderProps {
  progress: number;
  onJumpToClass?: () => void;
}

const homeApps = [
  { name: "YouTube", bg: "from-red-500 to-rose-600", icon: "▶" },
  { name: "PW Live", bg: "from-slate-800 to-slate-950", icon: "PW" },
  { name: "Instagram", bg: "from-amber-400 via-pink-500 to-purple-600", icon: "IG" },
  { name: "Notes", bg: "from-amber-400 to-orange-500", icon: "N" },
  { name: "ClassFocus", bg: "from-blue-500 to-blue-700", icon: "CF" },
  { name: "Zoom", bg: "from-sky-400 to-blue-600", icon: "Z" },
  { name: "Telegram", bg: "from-sky-400 to-cyan-600", icon: "TG" },
  { name: "Clock", bg: "from-indigo-500 to-violet-600", icon: "8" },
];

export default function SceneReminder({
  progress,
  onJumpToClass,
}: SceneReminderProps) {
  // Smooth heads-up notification slide-in starting at 14% progress
  const bannerVisible = progress >= 14;
  const isTapped = progress >= 62;
  const isLaunching = progress >= 82;

  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-b from-[#0b1530] via-[#132552] to-[#0b1120] text-white flex flex-col justify-between p-4">
      {/* Subtle Wallpaper Bokeh Glows */}
      <div className="pointer-events-none absolute -top-10 -left-8 w-44 h-44 rounded-full bg-blue-500/25 blur-3xl" />
      <div className="pointer-events-none absolute bottom-16 -right-10 w-44 h-44 rounded-full bg-cyan-400/20 blur-3xl" />

      {/* High-Priority Heads-Up Notification Banner (Drops from top) */}
      <div
        className={`relative z-30 transition-all duration-500 ease-out ${
          bannerVisible
            ? "translate-y-0 opacity-100"
            : "-translate-y-24 opacity-0"
        }`}
      >
        <button
          type="button"
          onClick={onJumpToClass}
          className={`w-full text-left rounded-2xl p-3 border backdrop-blur-xl transition-all duration-200 ${
            isTapped
              ? "bg-white text-[#0f172a] border-[#2563eb] scale-[0.97] shadow-[0_0_0_3px_rgba(59,130,246,0.35),0_16px_30px_-8px_rgba(0,0,0,0.45)]"
              : "bg-white/95 text-[#0f172a] border-white/80 shadow-[0_14px_30px_-8px_rgba(0,0,0,0.45)]"
          }`}
        >
          <div className="flex items-start gap-2.5">
            {/* App Shield Icon */}
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#3b82f6] to-[#1d4ed8] text-white flex items-center justify-center shrink-0 shadow-sm">
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.3}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                />
              </svg>
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-1">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#2563eb]">
                  ClassFocus Lock • Now
                </span>
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
              </div>
              <p className="text-xs font-extrabold text-[#0f172a] truncate mt-0.5">
                Class Starting: Power Electronics
              </p>
              <p className="text-[10px] font-semibold text-slate-500 truncate">
                08:00 PM – 09:00 PM • Focus Lock Ready
              </p>

              <div className="mt-2 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 rounded-lg bg-[#2563eb] px-2.5 py-1 text-[10px] font-extrabold text-white">
                  {isLaunching ? "Opening Study App..." : "Open Study App →"}
                </span>
                <span className="text-[9px] font-bold text-emerald-600">
                  Calls Allowed
                </span>
              </div>
            </div>
          </div>
        </button>
      </div>

      {/* Center Android Home Clock Widget */}
      <div
        className={`relative z-10 text-center space-y-1 transition-all duration-300 ${
          bannerVisible ? "opacity-80 scale-95" : "opacity-100 scale-100"
        }`}
      >
        <p className="text-5xl font-extrabold tracking-tight tabular-nums text-white drop-shadow-sm">
          08:00
        </p>
        <p className="text-xs font-semibold text-blue-200/90">
          Friday, 1 January • 1 Class Scheduled
        </p>
      </div>

      {/* Bottom App Grid + Dock */}
      <div className="relative z-10 space-y-4">
        {/* 4x2 App Icons */}
        <div className="grid grid-cols-4 gap-3 px-1">
          {homeApps.map((app) => (
            <div key={app.name} className="flex flex-col items-center gap-1">
              <div
                className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${app.bg} flex items-center justify-center text-xs font-extrabold text-white shadow-md border border-white/15`}
              >
                {app.icon}
              </div>
              <span className="text-[9px] font-semibold text-slate-200/90 truncate max-w-[54px]">
                {app.name}
              </span>
            </div>
          ))}
        </div>

        {/* Frosted Android Dock */}
        <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 px-4 py-2.5 flex items-center justify-between">
          <span className="w-9 h-9 rounded-xl bg-emerald-500 flex items-center justify-center text-white text-xs font-bold shadow-sm">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          </span>
          <span className="w-9 h-9 rounded-xl bg-sky-500 flex items-center justify-center text-white text-xs font-bold shadow-sm">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
          </span>
          <span className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white text-xs font-extrabold shadow-sm">
            G
          </span>
          <span className="w-9 h-9 rounded-xl bg-slate-700 flex items-center justify-center text-white text-xs font-bold shadow-sm">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
              <circle cx="12" cy="13" r="3" />
            </svg>
          </span>
        </div>
      </div>

      {/* Smooth Transition Wash into Study App */}
      {isLaunching && (
        <div className="pointer-events-none absolute inset-0 z-40 bg-[#0b1120]/45 backdrop-blur-[2px] flex items-center justify-center animate-fadeIn">
          <div className="rounded-2xl bg-[#2563eb] px-4 py-2 text-xs font-extrabold text-white shadow-xl">
            Starting Focus Lock...
          </div>
        </div>
      )}
    </div>
  );
}
