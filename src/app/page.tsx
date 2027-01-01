import Link from "next/link";
import syncData from "../../public/classfocus-sync.json";

// TODO: You can unlock/add a custom external APK link (e.g., GitHub Releases / Google Drive) here later
const APK_DOWNLOAD_URL = syncData.apkUrl || "/downloads/ClassFocusLock.apk";
const APP_VERSION = syncData.latestVersion || "5.0";

const CORE_FEATURES = [
  {
    title: "Smart Study Lock",
    description:
      "Auto-detects popular study apps like YouTube, Zoom, Google Meet, Physics Wallah, Unacademy, and Khan Academy — plus a fallback list for local coaching apps.",
    accent: "bg-blue-50 text-royal border-blue-200",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
  },
  {
    title: "Persistent Class Reminders",
    description:
      "Triggers exact class-start alarms and repeats high-priority sound and vibration alerts until you actually open your selected study app.",
    accent: "bg-indigo-50 text-indigo-600 border-indigo-200",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
      </svg>
    ),
  },
  {
    title: "Incoming Call Exception",
    description:
      "Phone dialers and in-call screens always stay whitelisted during class time so urgent family calls ring normally, then focus resumes right after.",
    accent: "bg-emerald-50 text-emerald-600 border-emerald-200",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
  },
  {
    title: "Social Media Blocker",
    description:
      "Instagram, Facebook, Snapchat, TikTok, Threads, and X/Twitter are permanently excluded from class selection and silenced automatically during class hours.",
    accent: "bg-rose-50 text-rose-600 border-rose-200",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
      </svg>
    ),
  },
  {
    title: "Online / Offline Mode",
    description:
      "Schedules, alarms, reminders, and locking work 100% offline. When connected, the app quietly refreshes a daily study tip and optional version updates.",
    accent: "bg-sky-50 text-sky-600 border-sky-200",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
      </svg>
    ),
  },
];

const STEPS = [
  {
    number: "01",
    title: "Schedule Your Class",
    text: "Enter your subject name, start and end times, repeat days, and choose one study app from the filtered smart picker.",
  },
  {
    number: "02",
    title: "Grant Standard Permissions",
    text: "Enable Usage Access, Display Over Other Apps, Notification Access, Exact Alarms, and Post Notifications in seconds.",
  },
  {
    number: "03",
    title: "Study Without Distractions",
    text: "Open your class app when the reminder sounds. Everything distracting stays locked out until the class ends.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen hero-backdrop">
      {/* Clean Minimal Navigation */}
      <header className="w-full max-w-6xl mx-auto px-5 sm:px-8 pt-6 pb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl btn-blue-3d flex items-center justify-center font-mono font-bold text-white text-sm">
            CF
          </div>
          <span className="font-extrabold text-lg tracking-tight text-ink">
            ClassFocus Lock
          </span>
        </div>
        <nav className="flex items-center gap-6 text-sm font-semibold text-slateSub">
          <a href="#features" className="hidden sm:inline hover:text-royal transition-colors">
            Features
          </a>
          <a href="#how-it-works" className="hidden sm:inline hover:text-royal transition-colors">
            How It Works
          </a>
          <a
            href={APK_DOWNLOAD_URL}
            download
            className="px-4 py-2 rounded-xl bg-white border border-slate-200 shadow-sm text-royal hover:border-blue-300 transition-colors"
          >
            Download v{APP_VERSION}
          </a>
        </nav>
      </header>

      <main className="w-full max-w-6xl mx-auto px-5 sm:px-8">
        {/* 1. HERO SECTION */}
        <section className="py-12 sm:py-16 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-blue-200 shadow-sm text-xs font-mono font-bold text-royal tracking-wide">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              ANDROID APP • VERSION {APP_VERSION}
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-ink leading-[1.08]">
              ClassFocus Lock
            </h1>

            <p className="text-lg sm:text-xl text-slateSub max-w-2xl leading-relaxed">
              Attend online classes with total focus. Lock your phone onto one
              study app until the bell rings, block social media distractions
              automatically, and never miss an important phone call.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={APK_DOWNLOAD_URL}
                download
                className="btn-blue-3d inline-flex items-center gap-3 px-7 py-4 text-base font-bold"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V3" />
                </svg>
                Download APK (v{APP_VERSION})
              </a>

              {/* TODO: You can unlock/add Google Play Store badge here later */}
              {/* TODO: You can unlock/add YouTube demo video button here later */}
            </div>

            <p className="text-xs font-medium text-slateMuted">
              Android 8.0+ • Ultra-light 3–5 MB release build • No login required
            </p>
          </div>

          {/* Clean Visual Preview (White + 3D-Depth Android UI Preview) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            {/* TODO: You can unlock/add real Android app screenshots carousel here later */}
            <div className="w-full max-w-[340px] rounded-[34px] bg-white p-3.5 border border-slate-200 shadow-[0_24px_60px_-20px_rgba(30,58,138,0.25),0_8px_0_0_#d5dfed]">
              <div className="rounded-[26px] bg-canvas p-4 space-y-3.5 border border-slate-100">
                <div className="flex items-center justify-between px-1">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-extrabold text-sm text-ink">ClassFocus Lock</span>
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                        ONLINE
                      </span>
                    </div>
                    <p className="text-[11px] text-slateMuted">1 active of 2 scheduled classes</p>
                  </div>
                  <div className="w-8 h-8 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                </div>

                {/* Active 3D Countdown Banner Preview */}
                <div className="card-3d-active p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-blue-50 text-[10px] font-mono font-bold text-royal">
                      <span className="w-1.5 h-1.5 rounded-full bg-royal" />
                      CLASS LOCK ACTIVE
                    </span>
                    <span className="text-[11px] text-royal font-bold">Locked</span>
                  </div>
                  <div className="flex items-end justify-between gap-2">
                    <div>
                      <p className="font-bold text-sm text-ink">Physics Live Class</p>
                      <p className="text-[11px] text-slateSub">YouTube • Calls allowed</p>
                    </div>
                    <p className="font-mono font-extrabold text-xl text-royal">42:18</p>
                  </div>
                  <div className="btn-blue-3d py-2.5 text-center text-xs font-bold">
                    Return to YouTube
                  </div>
                </div>

                {/* Study Tip Preview Card */}
                <div className="card-3d p-3.5 space-y-1">
                  <div className="flex items-center justify-between text-[10px] font-mono font-bold">
                    <span className="text-royal">DAILY FOCUS TIP</span>
                    <span className="text-slateMuted">ClassFocus</span>
                  </div>
                  <p className="text-xs text-ink font-medium leading-snug">
                    “One focused lecture saves three hours of revision.”
                  </p>
                </div>

                {/* Schedule Item Preview */}
                <div className="card-3d p-3 flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-xs text-ink">Chemistry Revision</p>
                    <p className="font-mono text-[11px] font-semibold text-royal">04:30 PM – 05:30 PM</p>
                    <p className="text-[10px] text-slateMuted">Mon–Fri • Physics Wallah</p>
                  </div>
                  <div className="w-9 h-5 rounded-full bg-royal p-0.5 flex justify-end items-center">
                    <div className="w-4 h-4 rounded-full bg-white shadow-sm" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. CORE FEATURES SECTION */}
        <section id="features" className="py-12 space-y-8">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-mono font-bold tracking-widest text-royal uppercase">
              Core Features
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-ink">
              Built strictly for real online classes
            </h2>
            <p className="text-slateSub">
              No streaks, no social feeds, no cluttered analytics — just reliable
              focus tools that respect your time and battery.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CORE_FEATURES.map((feature) => (
              <div key={feature.title} className="card-3d p-6 space-y-4">
                <div
                  className={`w-12 h-12 rounded-2xl border flex items-center justify-center ${feature.accent}`}
                >
                  {feature.icon}
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-ink">{feature.title}</h3>
                  <p className="text-sm text-slateSub leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. HOW IT WORKS */}
        <section id="how-it-works" className="py-12 space-y-8">
          <div className="space-y-2">
            <p className="text-xs font-mono font-bold tracking-widest text-royal uppercase">
              How It Works
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-ink">
              Three simple steps to zero distractions
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {STEPS.map((step) => (
              <div key={step.number} className="card-3d p-6 space-y-3">
                <span className="inline-block font-mono font-extrabold text-sm text-royal bg-blue-50 border border-blue-200 px-3 py-1 rounded-xl">
                  STEP {step.number}
                </span>
                <h3 className="text-lg font-bold text-ink">{step.title}</h3>
                <p className="text-sm text-slateSub leading-relaxed">{step.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 4. LIGHTWEIGHT & SAFE HIGHLIGHT */}
        <section className="py-12">
          <div className="card-3d-active p-7 sm:p-10 grid md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-5 space-y-2">
              <p className="text-xs font-mono font-bold tracking-widest text-royal uppercase">
                Lightweight &amp; Safe
              </p>
              <h2 className="text-3xl font-extrabold tracking-tight text-ink">
                Small footprint. Full privacy.
              </h2>
              <p className="text-sm text-slateSub leading-relaxed">
                Designed with zero heavy SDKs, zero user accounts, and standard
                Android permissions so it installs fast and runs smoothly on
                every student phone.
              </p>
            </div>

            <div className="md:col-span-7 grid sm:grid-cols-3 gap-4">
              <div className="rounded-2xl bg-white border border-blue-100 p-5 shadow-sm space-y-1">
                <p className="font-mono font-extrabold text-2xl text-royal">3–5 MB</p>
                <p className="text-sm font-bold text-ink">Ultra-Light APK</p>
                <p className="text-xs text-slateMuted">R8-optimized release with zero bloat.</p>
              </div>
              <div className="rounded-2xl bg-white border border-blue-100 p-5 shadow-sm space-y-1">
                <p className="font-mono font-extrabold text-2xl text-emerald-600">100%</p>
                <p className="text-sm font-bold text-ink">Offline-First</p>
                <p className="text-xs text-slateMuted">Core locking works with no internet.</p>
              </div>
              <div className="rounded-2xl bg-white border border-blue-100 p-5 shadow-sm space-y-1">
                <p className="font-mono font-extrabold text-2xl text-indigo-600">5 Only</p>
                <p className="text-sm font-bold text-ink">Standard Permissions</p>
                <p className="text-xs text-slateMuted">Usage, Overlay, DND, Alarms, Alerts.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 5. MINIMAL FOOTER */}
      <footer className="mt-10 border-t border-slate-200/80 bg-white/70">
        <div className="w-full max-w-6xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <div className="flex items-center gap-2.5 text-slateSub">
            <span className="font-extrabold text-ink">ClassFocus Lock</span>
            <span>•</span>
            <span className="font-mono text-xs bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200">
              v{APP_VERSION}
            </span>
          </div>
          <div className="flex items-center gap-6 font-medium text-slateSub">
            <a href="#features" className="hover:text-royal transition-colors">
              Features
            </a>
            <a href={APK_DOWNLOAD_URL} download className="hover:text-royal transition-colors">
              Download APK
            </a>
            <Link href="/privacy" className="hover:text-royal transition-colors">
              Privacy
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
