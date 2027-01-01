import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export const metadata: Metadata = {
  title: "Features — ClassFocus Lock v5.0",
  description:
    "Explore ClassFocus Lock features: Smart Study App Picker, strict social media blacklist, incoming call exception, persistent class reminders, and battery-smart offline mode.",
};

const blacklistedApps = [
  "Instagram",
  "Facebook",
  "FB Lite",
  "Snapchat",
  "TikTok",
  "Threads",
  "X / Twitter",
];

const detectedStudyApps = [
  { name: "YouTube Live", tag: "Auto" },
  { name: "Physics Wallah", tag: "Auto" },
  { name: "Zoom / Meet", tag: "Auto" },
  { name: "Unacademy", tag: "Auto" },
  { name: "Local Coaching App", tag: "Search" },
];

const behaviorRows = [
  {
    item: "Selected Study App",
    during: "Allowed & Locked In",
    outside: "Normal Access",
    duringTone: "text-[#2563eb] bg-blue-50 border-blue-100",
  },
  {
    item: "Instagram, Facebook, Reels & X",
    during: "Blocked & Hidden from Picker",
    outside: "Normal Access",
    duringTone: "text-rose-600 bg-rose-50 border-rose-100",
  },
  {
    item: "Incoming Phone Calls",
    during: "Allowed (Auto-Resumes After)",
    outside: "Normal Access",
    duringTone: "text-emerald-700 bg-emerald-50 border-emerald-100",
  },
  {
    item: "Distracting App Notifications",
    during: "Muted via DND Guard",
    outside: "Normal Alerts",
    duringTone: "text-indigo-700 bg-indigo-50 border-indigo-100",
  },
  {
    item: "Background Monitoring",
    during: "Active Only in Class Window",
    outside: "Stopped (Saves Battery)",
    duringTone: "text-slate-700 bg-slate-100 border-slate-200",
  },
];

export default function FeaturesPage() {
  return (
    <div className="min-h-screen hero-backdrop text-[#0f172a] selection:bg-blue-600/15 selection:text-blue-900">
      <Navbar />

      <main className="w-full max-w-7xl mx-auto px-4 sm:px-8 pt-8 sm:pt-12 pb-16 space-y-14">
        {/* Page Header + Breadcrumb */}
        <section className="space-y-5 max-w-3xl">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
            <Link href="/" className="hover:text-[#2563eb] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#2563eb]">Features</span>
          </div>

          <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#2563eb] bg-white border border-blue-100 px-3.5 py-1.5 rounded-full shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#2563eb]" />
            ClassFocus Lock v5.0 Capabilities
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#0f172a]">
            Designed Around{" "}
            <span className="bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] bg-clip-text text-transparent">
              Real Online Classes.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Every feature works specifically inside your scheduled class hours—keeping
            study apps uninterrupted, social media locked out, and urgent phone calls
            reachable without bloat or extra setup.
          </p>
        </section>

        {/* Upgraded Asymmetric Bento Feature Grid */}
        <section className="grid lg:grid-cols-12 gap-6">
          {/* Card 1: Wide Featured — Smart Study App Picker */}
          <article className="lg:col-span-7 card-3d-active p-6 sm:p-8 flex flex-col justify-between gap-6 relative overflow-hidden">
            <div className="absolute -top-16 -right-16 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="space-y-3 relative z-10">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#2563eb] bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
                  Upgraded in v5.0
                </span>
                <span className="text-xs font-bold text-slate-500">
                  2-Section Picker
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] tracking-tight">
                Smart Study App Picker
              </h2>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                Automatically detects popular study platforms in Section 1 and provides
                a searchable fallback list in Section 2 for local coaching apps—while
                permanently filtering out social media apps so they cannot be picked as
                class apps.
              </p>
            </div>

            {/* Mini Interactive-Style UI Mockup */}
            <div className="relative z-10 bg-white border border-blue-100 rounded-2xl p-4 shadow-sm space-y-3">
              <div className="flex items-center gap-2 bg-[#f4f7fb] border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-400 font-semibold">
                <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z" />
                </svg>
                <span>Search coaching or study apps...</span>
              </div>

              <div className="grid sm:grid-cols-2 gap-2">
                {detectedStudyApps.map((app, i) => (
                  <div
                    key={app.name}
                    className={`flex items-center justify-between rounded-xl px-3 py-2 border text-xs font-bold ${
                      i === 0
                        ? "bg-blue-50/70 border-blue-200 text-[#0f172a]"
                        : "bg-[#f8fafe] border-slate-200/80 text-slate-700"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      <span
                        className={`w-4 h-4 rounded-md flex items-center justify-center text-[10px] ${
                          i === 0
                            ? "bg-[#2563eb] text-white"
                            : "border border-slate-300 bg-white"
                        }`}
                      >
                        {i === 0 ? "✓" : ""}
                      </span>
                      {app.name}
                    </span>
                    <span className="text-[10px] font-extrabold text-[#2563eb] bg-white border border-blue-100 px-2 py-0.5 rounded-full">
                      {app.tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </article>

          {/* Card 2: Strict Social Media Blacklist */}
          <article className="lg:col-span-5 card-3d p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-rose-50 border border-rose-100 flex items-center justify-center">
                  <svg className="w-6 h-6 text-rose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                  </svg>
                </div>
                <span className="text-xs font-extrabold text-rose-600 bg-rose-50 border border-rose-100 px-3 py-1 rounded-full">
                  Excluded &amp; Blocked
                </span>
              </div>

              <h2 className="text-2xl font-extrabold text-[#0f172a]">
                Strict Social Media Blacklist
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Distracting platforms are hidden from the study picker and blocked
                during scheduled classes, redirecting you straight back to your lesson.
              </p>
            </div>

            <div className="bg-rose-50/60 border border-rose-100 rounded-2xl p-4 space-y-2.5">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-rose-700">
                Permanently Excluded from Class Picker
              </p>
              <div className="flex flex-wrap gap-2">
                {blacklistedApps.map((name) => (
                  <span
                    key={name}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-700 bg-white border border-rose-200/80 px-2.5 py-1 rounded-xl"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </article>

          {/* Card 3: Incoming Calls Allowed */}
          <article className="lg:col-span-4 card-3d p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center">
                  <svg className="w-5 h-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <span className="text-[11px] font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded-full">
                  Smart Exception
                </span>
              </div>

              <h3 className="text-xl font-extrabold text-[#0f172a]">
                Incoming Calls Allowed
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Phone dialer and in-call screens are whitelisted so urgent calls connect
                normally, and the study lock resumes once the call ends.
              </p>
            </div>

            <div className="bg-emerald-50/60 border border-emerald-100 rounded-2xl px-3.5 py-2.5 flex items-center justify-between text-xs font-bold text-emerald-800">
              <span>Call Status</span>
              <span>Whitelist Active ✓</span>
            </div>
          </article>

          {/* Card 4: Persistent Class Reminders */}
          <article className="lg:col-span-4 card-3d p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center">
                  <svg className="w-5 h-5 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                  </svg>
                </div>
                <span className="text-[11px] font-extrabold text-indigo-700 bg-indigo-50 border border-indigo-100 px-2.5 py-1 rounded-full">
                  On-Time Alerts
                </span>
              </div>

              <h3 className="text-xl font-extrabold text-[#0f172a]">
                Persistent Class Reminders
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Sends repeating class-start reminders when it is time to join and stops
                them as soon as you open your chosen Study App.
              </p>
            </div>

            <div className="bg-indigo-50/60 border border-indigo-100 rounded-2xl px-3.5 py-2.5 flex items-center justify-between text-xs font-bold text-indigo-800">
              <span>Reminder Auto-Stop</span>
              <span>On App Open</span>
            </div>
          </article>

          {/* Card 5: Offline/Online Hybrid Mode (New Upgrade) */}
          <article className="lg:col-span-4 card-3d p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-2xl bg-sky-50 border border-sky-100 flex items-center justify-center">
                  <svg className="w-5 h-5 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                  </svg>
                </div>
                <span className="text-[11px] font-extrabold text-sky-700 bg-sky-50 border border-sky-100 px-2.5 py-1 rounded-full">
                  Hybrid Mode
                </span>
              </div>

              <h3 className="text-xl font-extrabold text-[#0f172a]">
                Offline Core + Daily Study Tip
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Schedules, locks, and built-in focus quotes work offline on-device. When
                connected, the app quietly refreshes a daily study tip from a tiny
                read-only file.
              </p>
            </div>

            <div className="bg-sky-50/60 border border-sky-100 rounded-2xl px-3.5 py-2.5 flex items-center justify-between text-xs font-bold text-sky-800">
              <span>Account Needed</span>
              <span>None (Local Save)</span>
            </div>
          </article>

          {/* Card 6: Wide Banner — Battery-Smart Engine & DND Guard (New Upgrade) */}
          <article className="lg:col-span-12 card-3d p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider text-[#2563eb] bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
                New Optimization • Under 5 MB Release Target
              </div>
              <h3 className="text-2xl font-extrabold text-[#0f172a]">
                Battery-Smart Active Window &amp; DND Guard
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Instead of running heavy background monitors all day, ClassFocus Lock
                checks foreground apps only while a scheduled class is active (roughly
                every 500 ms) and stops immediately when your class ends.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 shrink-0 w-full md:w-auto">
              <div className="bg-[#f4f7fb] border border-slate-200/90 rounded-2xl px-5 py-4 text-center">
                <p className="text-xl font-extrabold text-[#2563eb]">500 ms</p>
                <p className="text-[11px] font-bold text-slate-500 mt-0.5">
                  In-Class Check
                </p>
              </div>
              <div className="bg-[#f4f7fb] border border-slate-200/90 rounded-2xl px-5 py-4 text-center">
                <p className="text-xl font-extrabold text-[#0f172a]">Idle</p>
                <p className="text-[11px] font-bold text-slate-500 mt-0.5">
                  Outside Class
                </p>
              </div>
            </div>
          </article>
        </section>

        {/* Clean Comparison Matrix Card */}
        <section className="card-3d overflow-hidden">
          <div className="p-6 sm:p-8 border-b border-slate-200/80 space-y-1.5">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#2563eb]">
              At a Glance
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a]">
              How ClassFocus Lock Behaves
            </h2>
            <p className="text-sm text-slate-500">
              Behavior may vary slightly across Android versions and device battery settings.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[540px]">
              <thead>
                <tr className="bg-[#f8fafe] border-b border-slate-200/80 text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  <th className="px-6 py-4">App / Function</th>
                  <th className="px-6 py-4">During Scheduled Class</th>
                  <th className="px-6 py-4">Outside Class Hours</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/70 text-sm">
                {behaviorRows.map((row) => (
                  <tr key={row.item} className="hover:bg-blue-50/30 transition-colors">
                    <td className="px-6 py-4 font-bold text-[#0f172a]">{row.item}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-block text-xs font-extrabold px-3 py-1 rounded-full border ${row.duringTone}`}
                      >
                        {row.during}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-semibold text-slate-500">
                      {row.outside}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Next-Page Navigation CTA (No Download Embed on Features Page) */}
        <section className="card-3d-active p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a]">
              Ready to Set Up Your First Class?
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Check the 3-step setup guide to configure your timetable and standard
              permissions in a couple of minutes.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/guide"
              className="btn-blue-3d px-6 py-3.5 text-sm font-extrabold inline-flex items-center gap-2"
            >
              Open Setup Guide →
            </Link>
            <Link
              href="/#live-demo"
              className="card-3d px-5 py-3.5 text-sm font-extrabold text-slate-700 inline-flex items-center gap-2"
            >
              Try 3D Demo
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
