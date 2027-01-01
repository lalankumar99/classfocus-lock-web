const features = [
  {
    title: "Smart Study App Lock",
    desc: "Automatically detects study apps (YouTube, Zoom, PW, Unacademy, or any local coaching app) and locks your phone strictly onto it until your class timer ends.",
    badge: "Auto-Lock",
    accent: "bg-blue-50 text-[#2563eb] border-blue-100",
    icon: (
      <svg className="w-6 h-6 text-[#2563eb]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
  },
  {
    title: "Strict Social Media Blacklist",
    desc: "Instagram, Facebook, Snapchat, TikTok, Threads, and X are permanently excluded from study apps and blocked throughout your class hours.",
    badge: "Zero Distraction",
    accent: "bg-rose-50 text-rose-600 border-rose-100",
    icon: (
      <svg className="w-6 h-6 text-rose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
      </svg>
    ),
  },
  {
    title: "Incoming Calls Always Allowed",
    desc: "Urgent phone calls ring and connect normally even during strict lock mode. As soon as the call ends, your study lock resumes automatically.",
    badge: "Smart Exception",
    accent: "bg-emerald-50 text-emerald-700 border-emerald-100",
    icon: (
      <svg className="w-6 h-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
  },
  {
    title: "Persistent Class Reminders",
    desc: "Sends repeating high-priority alerts the exact second your scheduled class starts—and stops automatically once you open your Class App.",
    badge: "Never Miss",
    accent: "bg-indigo-50 text-indigo-600 border-indigo-100",
    icon: (
      <svg className="w-6 h-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
      </svg>
    ),
  },
];

const steps = [
  {
    num: "01",
    title: "Add Your Class Schedule",
    desc: "Enter your subject name, start & end time, and repeat days in seconds.",
  },
  {
    num: "02",
    title: "Tick Your Study App",
    desc: "Pick from auto-detected study apps or search any local coaching app.",
  },
  {
    num: "03",
    title: "Focus Without Distractions",
    desc: "Attend your live class peacefully while reels, chats & alerts stay locked out.",
  },
];

export default function FeaturesAndGuide() {
  return (
    <>
      {/* Core Features Grid */}
      <section id="features" className="space-y-8 scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-[#2563eb] bg-blue-50 border border-blue-100 px-3.5 py-1.5 rounded-full">
              Core Features
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0f172a]">
              Built Strictly for Serious Students
            </h2>
          </div>
          <p className="text-sm text-slate-500 max-w-sm">
            No ads, no bloated menus, and no login walls—only the exact tools
            you need to finish every online class on time.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {features.map((item) => (
            <div
              key={item.title}
              className="card-3d p-6 sm:p-8 flex flex-col justify-between space-y-5"
            >
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-[#f4f7fb] border border-slate-200/80 flex items-center justify-center shadow-sm">
                  {item.icon}
                </div>
                <span
                  className={`text-xs font-extrabold px-3 py-1 rounded-full border ${item.accent}`}
                >
                  {item.badge}
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-extrabold text-[#0f172a]">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3-Step Quick Setup Guide */}
      <section id="how-it-works" className="space-y-8 scroll-mt-24">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-[#2563eb] bg-blue-50 border border-blue-100 px-3.5 py-1.5 rounded-full">
            Quick Setup Guide
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0f172a]">
            Ready in 3 Simple Steps
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((step) => (
            <div key={step.num} className="card-3d p-6 sm:p-7 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#3b82f6] to-[#2563eb] text-white font-extrabold flex items-center justify-center shadow-[0_4px_0_0_#1e40af]">
                {step.num}
              </div>
              <div className="space-y-1.5">
                <h3 className="text-lg font-extrabold text-[#0f172a]">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
