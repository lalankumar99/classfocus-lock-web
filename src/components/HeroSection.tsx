import Link from "next/link";
import PhoneLiveDemo from "./PhoneLiveDemo";

const stats = [
  { value: "< 5 MB", label: "Ultra-Light Build" },
  { value: "100%", label: "Offline Core" },
  { value: "0 Ads", label: "Zero Tracking" },
  { value: "v5.0", label: "Stable Release" },
];

const supportedApps = [
  "YouTube Live",
  "Physics Wallah",
  "Zoom",
  "Google Meet",
  "Unacademy",
  "Any Coaching App",
];

export default function HeroSection() {
  return (
    <section className="relative pt-4 sm:pt-6 pb-4">
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Headline, Navigation Actions, Stats & Study App Strip */}
        <div className="lg:col-span-7 space-y-7">
          {/* Top Release Pill */}
          <div className="inline-flex flex-wrap items-center gap-2.5 text-xs font-extrabold uppercase tracking-wider text-[#2563eb] bg-white border border-blue-100/90 px-4 py-2 rounded-full shadow-[0_4px_14px_-6px_rgba(37,99,235,0.22)]">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>ClassFocus Lock v5.0</span>
            <span className="text-slate-300">•</span>
            <span className="text-slate-600">Built for Online Classes</span>
          </div>

          {/* Main Headline */}
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight leading-[1.07] text-[#0f172a]">
              Lock Into Your Class.{" "}
              <span className="bg-gradient-to-r from-[#2563eb] via-[#1d4ed8] to-[#3b82f6] bg-clip-text text-transparent">
                Block Every Distraction.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              An ultra-lightweight Android focus lock that keeps you strictly
              inside your selected study app during scheduled class hours—
              permanently blocking Instagram, Facebook &amp; distracting alerts
              while keeping urgent incoming phone calls allowed.
            </p>
          </div>

          {/* Primary & Secondary 3D Page Action Buttons (No Download on Home) */}
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <Link
              href="/features"
              className="btn-blue-3d px-7 py-4 text-base font-extrabold inline-flex items-center gap-2.5"
            >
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
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
              <span>Explore Features</span>
            </Link>

            <Link
              href="/guide"
              className="card-3d px-6 py-4 text-sm font-extrabold text-[#0f172a] inline-flex items-center gap-2"
            >
              <span>3-Step Setup Guide</span>
              <span className="text-[#2563eb]">→</span>
            </Link>

            <a
              href="#live-demo"
              className="lg:hidden inline-flex items-center gap-2 text-xs font-extrabold text-[#2563eb] bg-blue-50 border border-blue-100 px-4 py-2.5 rounded-xl"
            >
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
              <span>Jump to 3D Demo ↓</span>
            </a>
          </div>

          {/* 3D Highlight Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-white/95 border border-slate-200/80 rounded-2xl px-4 py-3.5 shadow-[0_4px_0_0_#e2e8f0,0_10px_20px_-10px_rgba(15,23,42,0.08)]"
              >
                <p className="text-lg sm:text-xl font-extrabold text-[#0f172a] tracking-tight">
                  {stat.value}
                </p>
                <p className="text-[11px] font-bold text-slate-500 mt-0.5">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* Supported Study Apps Strip */}
          <div className="bg-white/80 border border-slate-200/80 rounded-2xl p-4 space-y-2.5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-extrabold uppercase tracking-wider text-slate-500">
                Auto-Detected Study Apps
              </span>
              <span className="font-bold text-rose-600">
                Social Media Permanently Excluded
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {supportedApps.map((app) => (
                <span
                  key={app}
                  className="text-xs font-bold text-slate-700 bg-[#f4f7fb] border border-slate-200/90 px-3 py-1.5 rounded-xl"
                >
                  {app}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Live 3D Smartphone Simulation */}
        <div className="lg:col-span-5 flex justify-center">
          <PhoneLiveDemo />
        </div>
      </div>
    </section>
  );
}
