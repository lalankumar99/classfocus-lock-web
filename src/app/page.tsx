import Link from "next/link";

const features = [
  {
    title: "Smart Study App Lock",
    desc: "Automatically locks your phone onto your chosen study app (YouTube, Zoom, PW, Unacademy, or any coaching app) until your class timer ends.",
    badge: "Auto-Lock",
  },
  {
    title: "Persistent Class Reminders",
    desc: "Sends repeating high-priority alerts the moment your scheduled class starts—and stops automatically as soon as you open the Class App.",
    badge: "Never Miss",
  },
  {
    title: "Social Media Blacklist",
    desc: "Permanently blocks Instagram, Facebook, Snapchat, X, and distracting notifications during class hours so nothing breaks your focus.",
    badge: "Zero Distraction",
  },
  {
    title: "Incoming Calls Allowed",
    desc: "Important phone calls always ring and connect normally during class. As soon as the call ends, your study lock resumes automatically.",
    badge: "Safe & Smart",
  },
];

const steps = [
  {
    num: "01",
    title: "Schedule Your Class",
    desc: "Add your subject name, start & end time, and repeat days in seconds.",
  },
  {
    num: "02",
    title: "Tick Your Study App",
    desc: "Pick from auto-detected study apps or search any local coaching app.",
  },
  {
    num: "03",
    title: "Focus Without Distractions",
    desc: "Attend your class peacefully while distractions stay locked out until class ends.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen hero-backdrop text-[#0f172a]">
      {/* Top Navbar */}
      <header className="w-full max-w-6xl mx-auto px-4 sm:px-8 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-2xl bg-[#2563eb] text-white font-extrabold flex items-center justify-center shadow-md shadow-blue-600/30">
            CF
          </div>
          <span className="text-lg sm:text-xl font-extrabold tracking-tight">
            ClassFocus Lock
          </span>
        </div>

        <nav className="flex items-center gap-5 text-sm font-semibold text-slate-600">
          <a href="#features" className="hover:text-[#2563eb] transition-colors">
            Features
          </a>
          <a href="#how-it-works" className="hidden sm:inline hover:text-[#2563eb] transition-colors">
            How It Works
          </a>
          <Link href="/privacy" className="hover:text-[#2563eb] transition-colors">
            Privacy
          </Link>
        </nav>
      </header>

      <main className="w-full max-w-6xl mx-auto px-4 sm:px-8 pt-6 pb-20 space-y-20">
        {/* Hero Section */}
        <section className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2563eb] bg-white border border-blue-100 px-3.5 py-1.5 rounded-full shadow-sm">
              v5.0 • Offline-First Android App
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
              Attend Online Classes.{" "}
              <span className="text-[#2563eb]">Zero Distractions.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              A lightweight Android app (under 5 MB) that locks your phone onto
              your selected study app during scheduled class hours, blocks
              social media notifications, and keeps incoming calls allowed.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              {/* TODO: You can unlock/add your live GitHub Release APK download link in href below */}
              <a
                href="#download"
                className="btn-blue-3d px-7 py-4 text-base font-bold inline-flex items-center gap-2"
              >
                Download APK (v5.0)
              </a>

              <a
                href="#how-it-works"
                className="card-3d px-6 py-4 text-sm font-bold text-slate-700 inline-flex items-center"
              >
                See How It Works
              </a>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm font-semibold text-slate-500 pt-1">
              <span>• Under 5 MB APK</span>
              <span>• 100% Offline Core</span>
              <span>• No Login Required</span>
            </div>
          </div>

          {/* Clean 3D Visual Preview Card */}
          <div className="lg:col-span-5">
            <div className="card-3d-active p-6 sm:p-7 space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#2563eb] bg-blue-50 px-3 py-1 rounded-full">
                  Class Active
                </span>
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
                  Calls Allowed
                </span>
              </div>

              <div className="space-y-1">
                <p className="text-sm font-semibold text-slate-500">
                  Locked Study App
                </p>
                <h2 className="text-2xl font-extrabold text-[#0f172a]">
                  Power Electronics — Live
                </h2>
              </div>

              <div className="bg-white border border-blue-100 rounded-2xl p-4 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500">
                    Time Remaining
                  </p>
                  <p className="text-2xl font-extrabold text-[#2563eb] tracking-tight">
                    42:18
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-semibold text-slate-500">
                    Blocked
                  </p>
                  <p className="text-xs font-bold text-rose-600">
                    Instagram, FB, Reels
                  </p>
                </div>
              </div>

              {/* TODO: You can unlock/add real Android app screenshots or a YouTube demo preview here later */}
            </div>
          </div>
        </section>

        {/* Core Features */}
        <section id="features" className="space-y-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Built Strictly for Serious Students
            </h2>
            <p className="text-slate-600">
              No bloated themes, no ads, and no unnecessary settings—only what
              keeps you focused during live classes.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((item) => (
              <div key={item.title} className="card-3d p-6 sm:p-7 space-y-3">
                <span className="inline-block text-xs font-bold text-[#2563eb] bg-blue-50 px-3 py-1 rounded-full">
                  {item.badge}
                </span>
                <h3 className="text-xl font-bold text-[#0f172a]">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="space-y-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              How It Works
            </h2>
            <p className="text-slate-600">
              Set up your daily class timetable once and let ClassFocus Lock
              handle the rest automatically.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {steps.map((step) => (
              <div key={step.num} className="card-3d p-6 space-y-3">
                <span className="text-2xl font-extrabold text-[#2563eb]">
                  {step.num}
                </span>
                <h3 className="text-lg font-bold text-[#0f172a]">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Lightweight & Download CTA */}
        <section id="download" className="card-3d-active p-7 sm:p-10 text-center space-y-5">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Lightweight, Private & Ready for Your Next Class
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Works 100% offline with safe standard Android permissions. Online
            mode quietly fetches daily study tips without slowing down your
            phone.
          </p>
          <div className="pt-2">
            {/* TODO: You can unlock/add your direct APK download URL or Play Store badge here later */}
            <a
              href="/classfocus-sync.json"
              className="btn-blue-3d px-8 py-4 text-base font-bold inline-flex items-center gap-2"
            >
              Download ClassFocus Lock v5.0
            </a>
          </div>
        </section>
      </main>

      {/* Minimal Footer */}
      <footer className="border-t border-slate-200/80 py-8 px-4 sm:px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <p className="font-semibold text-slate-700">
            ClassFocus Lock • v5.0
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-[#2563eb] transition-colors">
              Privacy Policy
            </Link>
            {/* TODO: You can unlock/add Contact or GitHub links here later */}
          </div>
        </div>
      </footer>
    </div>
  );
}
