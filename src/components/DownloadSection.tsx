const releaseSpecs = [
  { label: "Version", value: "v5.0 (Stable)" },
  { label: "APK Size", value: "Under 5 MB (R8-Minified)" },
  { label: "Platform", value: "Android 8.0+ (API 26+)" },
  { label: "Core Mode", value: "100% Offline-First" },
  { label: "Account / Ads", value: "Zero Login • Zero Ads" },
  { label: "Sync File", value: "classfocus-sync.json (Read-Only)" },
];

const permissionsList = [
  {
    name: "Usage Access",
    why: "Detects when a blocked social app opens during class hours.",
  },
  {
    name: "Display Over Other Apps",
    why: "Shows the clean ClassFocus Lock screen to guide you back to class.",
  },
  {
    name: "Do Not Disturb / Notifications",
    why: "Mutes distracting alerts while allowing urgent incoming phone calls.",
  },
  {
    name: "Exact Alarms & Reminders",
    why: "Starts your class lock and persistent class reminders right on time.",
  },
];

export default function DownloadSection() {
  return (
    <section id="download" className="space-y-8 scroll-mt-24">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#2563eb] bg-blue-50 border border-blue-100 px-3.5 py-1.5 rounded-full">
            Official Download Hub
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0f172a]">
            Download ClassFocus Lock v5.0
          </h2>
        </div>
        <p className="text-sm text-slate-500 max-w-sm">
          Lightweight native Kotlin build—no heavy SDKs, no background drain
          outside your scheduled class hours.
        </p>
      </div>

      {/* Main 2-Column Download Hub */}
      <div className="grid lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Primary 3D Active Download Card */}
        <div className="lg:col-span-7 card-3d-active p-6 sm:p-8 flex flex-col justify-between space-y-6 relative overflow-hidden">
          <div className="absolute -top-16 -right-16 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="space-y-5 relative z-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#3b82f6] to-[#1d4ed8] text-white flex items-center justify-center shadow-[0_4px_0_0_#1e40af]">
                  <svg
                    className="w-6 h-6"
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
                  <h3 className="text-xl font-extrabold text-[#0f172a]">
                    Android Release APK
                  </h3>
                  <p className="text-xs font-semibold text-slate-500">
                    ClassFocus-Lock-v5.0-release.apk
                  </p>
                </div>
              </div>

              <span className="text-xs font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                Verified Offline Build
              </span>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Includes the upgraded wide White + 3D-Depth UI, Smart Study App
              Picker with strict social media blacklist (Instagram, Facebook,
              Snapchat, X), incoming call whitelist, and silent daily study tip
              sync.
            </p>

            {/* Primary Download CTA */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {/* TODO: Replace href below with your direct GitHub Release APK URL once uploaded */}
              <a
                href="/classfocus-sync.json"
                className="btn-blue-3d px-7 py-4 text-base font-extrabold inline-flex items-center gap-2.5"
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
                <span>Download v5.0 APK</span>
              </a>

              <a
                href="#how-it-works"
                className="px-5 py-4 rounded-2xl bg-white border border-slate-200 text-sm font-bold text-slate-700 hover:border-blue-300 hover:text-[#2563eb] transition-colors"
              >
                Install Guide →
              </a>
            </div>
          </div>

          {/* Release Specs Table */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 border-t border-blue-100/80 relative z-10">
            {releaseSpecs.map((spec) => (
              <div
                key={spec.label}
                className="bg-white/90 border border-slate-200/80 rounded-xl px-3.5 py-2.5"
              >
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                  {spec.label}
                </p>
                <p className="text-xs font-extrabold text-[#0f172a] mt-0.5">
                  {spec.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Safe Standard Permissions Card */}
        <div className="lg:col-span-5 card-3d p-6 sm:p-7 flex flex-col justify-between space-y-5">
          <div className="space-y-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-3 py-1 rounded-full">
              Transparent &amp; Safe
            </span>
            <h3 className="text-xl font-extrabold text-[#0f172a] pt-1">
              Standard Android Permissions Only
            </h3>
            <p className="text-xs sm:text-sm text-slate-500">
              Every permission stays dormant outside your scheduled class hours.
            </p>
          </div>

          <div className="space-y-3">
            {permissionsList.map((perm) => (
              <div
                key={perm.name}
                className="bg-[#f4f7fb] border border-slate-200/80 rounded-2xl p-3.5 flex items-start gap-3"
              >
                <div className="w-6 h-6 rounded-lg bg-blue-100 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-extrabold text-[#0f172a]">
                    {perm.name}
                  </p>
                  <p className="text-[11px] text-slate-500 leading-relaxed mt-0.5">
                    {perm.why}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
