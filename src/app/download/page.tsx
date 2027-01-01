import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export const metadata: Metadata = {
  title: "Download ClassFocus Lock v5.0 APK — Official Hub",
  description:
    "Download the lightweight ClassFocus Lock v5.0 Android APK (under 5 MB, R8-minified, offline-first) with release notes and step-by-step installation instructions.",
};

const releaseSpecs = [
  { label: "Latest Version", value: "v5.0 (Stable)" },
  { label: "APK Size", value: "Under 5 MB (R8-Minified)" },
  { label: "Minimum OS", value: "Android 8.0+ (API 26+)" },
  { label: "Architecture", value: "Universal Android (ARM)" },
  { label: "Core Mode", value: "100% Offline-First" },
  { label: "Ads & Login", value: "Zero Ads • No Sign-Up" },
];

const changelogV5 = [
  {
    tag: "UI",
    title: "Wide White + Royal Blue 3D-Depth Design",
    detail:
      "Refined off-white canvas (#F4F7FB), elevated tactile 3D cards, crisp pill badges, and edge-to-edge light status bar.",
  },
  {
    tag: "Picker",
    title: "2-Section Smart Study App Picker",
    detail:
      "Auto-detects popular study platforms in Section 1 and offers a searchable fallback list for local coaching apps in Section 2.",
  },
  {
    tag: "Lock",
    title: "Strict Social Media Blacklist",
    detail:
      "Instagram, Facebook, FB Lite, Snapchat, TikTok, Threads, and X are permanently hidden from the picker and blocked during class hours.",
  },
  {
    tag: "Calls",
    title: "Incoming Call Whitelist & Auto-Resume",
    detail:
      "Urgent phone calls ring and connect normally during active lock mode, automatically resuming focus as soon as the call ends.",
  },
  {
    tag: "Size",
    title: "Ultra-Compact Native Kotlin Build",
    detail:
      "Zero heavy third-party SDKs, local JSON schedule storage, and R8 minification keep the release APK compact and fast.",
  },
];

const installSteps = [
  {
    step: "01",
    title: "Download the Release APK",
    desc: "Tap the Royal Blue Download button above to save ClassFocus-Lock-v5.0-release.apk to your Android phone.",
  },
  {
    step: "02",
    title: "Allow Browser Install (If Prompted)",
    desc: "Tap the downloaded APK file in your Downloads folder. If Android asks, turn on \"Install unknown apps\" for your browser once.",
  },
  {
    step: "03",
    title: "Finish the 3-Step App Setup",
    desc: "Open ClassFocus Lock, add your class schedule, pick your study app, and enable the 5 standard permissions shown in the Setup Guide.",
  },
];

export default function DownloadPage() {
  return (
    <div className="min-h-screen hero-backdrop text-[#0f172a] selection:bg-blue-600/15 selection:text-blue-900">
      <Navbar />

      <main className="w-full max-w-7xl mx-auto px-4 sm:px-8 pt-8 sm:pt-12 pb-16 space-y-14">
        {/* Breadcrumb & Page Header */}
        <section className="space-y-5 max-w-3xl">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
            <Link href="/" className="hover:text-[#2563eb] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#2563eb]">Download</span>
          </div>

          <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#2563eb] bg-white border border-blue-100 px-3.5 py-1.5 rounded-full shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Official Android Release Hub
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#0f172a]">
            Download{" "}
            <span className="bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] bg-clip-text text-transparent">
              ClassFocus Lock v5.0
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Get the latest lightweight native Android release. Built to run
            offline-first with zero ads, zero login walls, and standard Android
            permissions only.
          </p>
        </section>

        {/* Primary Download Box + Verification Sidebar */}
        <section className="grid lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Hero 3D Download Card */}
          <div className="lg:col-span-8 card-3d-active p-6 sm:p-9 flex flex-col justify-between gap-7 relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-56 h-56 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="space-y-5 relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#3b82f6] via-[#2563eb] to-[#1d4ed8] text-white flex items-center justify-center shadow-[0_5px_0_0_#1e40af,0_12px_24px_-8px_rgba(37,99,235,0.45)] shrink-0">
                    <svg
                      className="w-7 h-7"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.3}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                      />
                    </svg>
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[#0f172a]">
                      ClassFocus Lock v5.0 (Release APK)
                    </h2>
                    <p className="text-xs sm:text-sm font-semibold text-slate-500">
                      File: ClassFocus-Lock-v5.0-release.apk • Android 8.0+
                    </p>
                  </div>
                </div>

                <span className="text-xs font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-full">
                  Latest Stable
                </span>
              </div>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Recommended build for all Android students. Includes the Smart
                Study App Picker, permanent social media exclusion, persistent
                class reminders, DND alert muting, and incoming call whitelist.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                {/* TODO: Replace href below with your direct GitHub Release APK URL once uploaded */}
                <a
                  href="/classfocus-sync.json"
                  download
                  className="btn-blue-3d px-8 py-4 text-base font-extrabold inline-flex items-center gap-2.5"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.4}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                    />
                  </svg>
                  <span>Download APK (v5.0)</span>
                </a>

                <Link
                  href="/guide"
                  className="card-3d px-6 py-4 text-sm font-extrabold text-slate-700 inline-flex items-center gap-2"
                >
                  <span>Setup Guide</span>
                  <span>→</span>
                </Link>
              </div>
              {/* TODO: You can unlock/add a Google Play Store badge or GitHub Releases mirror button here later */}
            </div>

            {/* Build Specs Matrix */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-5 border-t border-blue-100/90 relative z-10">
              {releaseSpecs.map((spec) => (
                <div
                  key={spec.label}
                  className="bg-white/95 border border-slate-200/80 rounded-2xl px-4 py-3"
                >
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                    {spec.label}
                  </p>
                  <p className="text-xs sm:text-sm font-extrabold text-[#0f172a] mt-0.5">
                    {spec.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Safety & Compatibility Card */}
          <aside className="lg:col-span-4 card-3d p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-3 py-1 rounded-full">
                Clean &amp; Lightweight
              </span>

              <h3 className="text-xl font-extrabold text-[#0f172a]">
                Why Students Trust This Build
              </h3>

              <ul className="space-y-3 text-sm text-slate-600">
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-lg bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center shrink-0 mt-0.5 text-xs font-extrabold">
                    ✓
                  </span>
                  <span>
                    <strong className="text-[#0f172a]">100% Local Data:</strong>{" "}
                    Schedules and study apps stay on your phone—never uploaded.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-lg bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center shrink-0 mt-0.5 text-xs font-extrabold">
                    ✓
                  </span>
                  <span>
                    <strong className="text-[#0f172a]">Zero Bloat:</strong> No
                    analytics trackers, ad SDKs, or mandatory sign-in screens.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-lg bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center shrink-0 mt-0.5 text-xs font-extrabold">
                    ✓
                  </span>
                  <span>
                    <strong className="text-[#0f172a]">Battery Friendly:</strong>{" "}
                    Focus guard runs strictly inside scheduled class windows.
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-[#f4f7fb] border border-slate-200/90 rounded-2xl p-4 space-y-2">
              <p className="text-xs font-extrabold text-[#0f172a]">
                Already Installed ClassFocus Lock?
              </p>
              <p className="text-xs text-slate-500 leading-relaxed">
                You can install v5.0 directly over an older release to keep your
                existing local schedules intact.
              </p>
              <Link
                href="/privacy"
                className="inline-flex items-center gap-1 text-xs font-extrabold text-[#2563eb] hover:underline pt-1"
              >
                Read Privacy Policy →
              </Link>
            </div>
          </aside>
        </section>

        {/* How to Install APK (3 Steps) */}
        <section className="space-y-6">
          <div className="space-y-1.5 max-w-2xl">
            <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-[#2563eb] bg-blue-50 border border-blue-100 px-3.5 py-1.5 rounded-full">
              Android Installation
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0f172a]">
              Install in 3 Quick Steps
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {installSteps.map((item) => (
              <div key={item.step} className="card-3d p-6 space-y-3.5">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#3b82f6] to-[#2563eb] text-white font-extrabold flex items-center justify-center shadow-[0_4px_0_0_#1e40af]">
                  {item.step}
                </div>
                <h3 className="text-lg font-extrabold text-[#0f172a]">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* What's New in v5.0 (Changelog) */}
        <section className="card-3d p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-slate-200/80 pb-5">
            <div className="space-y-1.5">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#2563eb]">
                Release Notes
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a]">
                What&apos;s New in v5.0
              </h2>
            </div>
            <span className="text-xs font-bold text-slate-500">
              Release Build • January 2027
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {changelogV5.map((entry) => (
              <div
                key={entry.title}
                className="bg-[#f8fafe] border border-slate-200/80 rounded-2xl p-4 flex items-start gap-3.5"
              >
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#2563eb] bg-blue-50 border border-blue-200/70 px-2.5 py-1 rounded-lg shrink-0 mt-0.5">
                  {entry.tag}
                </span>
                <div className="space-y-1">
                  <h3 className="text-sm font-extrabold text-[#0f172a]">
                    {entry.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {entry.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
