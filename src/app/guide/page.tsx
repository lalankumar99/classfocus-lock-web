import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export const metadata: Metadata = {
  title: "Setup Guide — ClassFocus Lock v5.0",
  description:
    "Step-by-step guide to schedule classes, pick your study app, enable the 5 standard Android permissions, and keep ClassFocus Lock running reliably.",
};

const setupSteps = [
  {
    num: "01",
    title: "Create Your Class Schedule",
    duration: "~20 sec",
    summary:
      "Open the Add Class screen, enter your subject name (for example, Power Electronics or Maths), select start and end times, and pick the days it repeats.",
    checklist: [
      "Double-check AM / PM before saving your timetable.",
      "Give each class a clear title so reminders are easy to spot.",
      "Schedules save locally on your device for offline access.",
    ],
    miniLabel: "Example Entry",
    miniValue: "Mon–Sat • 08:00 PM – 09:00 PM",
  },
  {
    num: "02",
    title: "Select Your Study App",
    duration: "~15 sec",
    summary:
      "Use the 2-section Smart Study App Picker to choose the app where your online class runs. Section 1 shows detected study platforms, and Section 2 lets you search custom or local coaching apps.",
    checklist: [
      "Pick YouTube, Zoom, Google Meet, PW, Unacademy, or any coaching app.",
      "Use the top search bar if your institute app is not listed first.",
      "Social media apps (Instagram, Facebook, Snapchat, X) stay excluded from the picker.",
    ],
    miniLabel: "Selected Target",
    miniValue: "Study App Linked • Socials Blocked",
  },
  {
    num: "03",
    title: "Enable Standard Permissions Once",
    duration: "~1 min",
    summary:
      "Visit the Permissions Setup screen and turn on the 5 standard Android toggles below. Outside your scheduled class window, monitoring stops automatically to help save battery.",
    checklist: [
      "Turn on Usage Access and Display Over Other Apps first.",
      "Allow Do Not Disturb / Notification Access to mute distracting alerts.",
      "Enable Exact Alarms and Post Notifications for on-time class reminders.",
    ],
    miniLabel: "After Setup",
    miniValue: "Ready • Calls Stay Allowed",
  },
];

const permissions = [
  {
    name: "Usage Access",
    level: "Required",
    levelTone: "bg-blue-50 text-[#2563eb] border-blue-200/80",
    purpose:
      "Detects which app is currently on screen during an active class so blocked social media apps can be intercepted quickly.",
    where: "Android Settings → Special app access → Usage access → ClassFocus Lock",
    icon: (
      <svg className="w-5 h-5 text-[#2563eb]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    name: "Display Over Other Apps",
    level: "Required",
    levelTone: "bg-blue-50 text-[#2563eb] border-blue-200/80",
    purpose:
      "Displays the ClassFocus Lock overlay screen whenever a distracting app is opened during class hours, letting you jump back into your lesson.",
    where: "Android Settings → Special app access → Display over other apps → Allow",
    icon: (
      <svg className="w-5 h-5 text-[#2563eb]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    name: "Do Not Disturb / Notification Access",
    level: "Recommended",
    levelTone: "bg-indigo-50 text-indigo-700 border-indigo-200/80",
    purpose:
      "Helps quiet distracting pop-up notifications from chats and social apps during your class while keeping phone calls reachable.",
    where: "Android Settings → Notifications / Special access → Do Not Disturb access",
    icon: (
      <svg className="w-5 h-5 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
      </svg>
    ),
  },
  {
    name: "Exact Alarms",
    level: "Required",
    levelTone: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
    purpose:
      "Allows scheduled classes and focus windows to trigger on the minute rather than being delayed by Android idle batching.",
    where: "Android Settings → Apps → ClassFocus Lock → Alarms & reminders → Allow",
    icon: (
      <svg className="w-5 h-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    name: "Post Notifications",
    level: "Required",
    levelTone: "bg-amber-50 text-amber-700 border-amber-200/80",
    purpose:
      "Shows the active class status bar indicator and sends persistent class-start reminders until you open your selected Study App.",
    where: "Android Settings → Apps → ClassFocus Lock → Notifications → Allow",
    icon: (
      <svg className="w-5 h-5 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
      </svg>
    ),
  },
];

const deviceTips = [
  {
    brand: "Oppo / Realme / OnePlus",
    tip: "Open App Info → Battery usage and allow background activity so scheduled classes are not stopped early by ColorOS power saving.",
  },
  {
    brand: "Redmi / POCO / Xiaomi",
    tip: "In App Info → Battery saver, choose \"No restrictions\" and optionally enable Autostart if reminders miss after a reboot.",
  },
  {
    brand: "Samsung / Vivo / Motorola",
    tip: "Set battery usage for ClassFocus Lock to \"Unrestricted\" and avoid adding the app to deep sleeping lists.",
  },
];

const faqs = [
  {
    q: "My local coaching app is not showing in Auto-Detected Study Apps. What should I do?",
    a: "Scroll down to Section 2 (Other Apps) inside the Smart Study App Picker and type the app name in the search bar. You can tick any non-social coaching or institute app there.",
  },
  {
    q: "Why are Instagram, Facebook, and Snapchat hidden from the Study App Picker?",
    a: "They are excluded from class apps on purpose so distracting social media platforms stay blocked during scheduled study sessions and cannot accidentally bypass your lock.",
  },
  {
    q: "Will important phone calls ring while my class is locked?",
    a: "Yes. Standard phone dialer and in-call screens are whitelisted during class hours, so incoming calls connect normally. Once the call ends, the lock returns to your study session.",
  },
  {
    q: "Do my class schedules work without an internet connection?",
    a: "Yes. Core scheduling, persistent reminders, app locking, and built-in focus quotes run locally offline on your phone. An internet connection is only used to refresh the optional daily study tip.",
  },
  {
    q: "What if a scheduled class reminder fires late or does not appear?",
    a: "Check that Exact Alarms and Post Notifications are enabled for ClassFocus Lock, then review the Battery Optimization tip above for your phone brand—menu names can vary slightly by Android version.",
  },
];

export default function GuidePage() {
  return (
    <div className="min-h-screen hero-backdrop text-[#0f172a] selection:bg-blue-600/15 selection:text-blue-900">
      <Navbar />

      <main className="w-full max-w-7xl mx-auto px-4 sm:px-8 pt-8 sm:pt-12 pb-16 space-y-16">
        {/* Breadcrumb & Hero Header */}
        <section className="space-y-5 max-w-3xl">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
            <Link href="/" className="hover:text-[#2563eb] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#2563eb]">Setup Guide</span>
          </div>

          <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#2563eb] bg-white border border-blue-100 px-3.5 py-1.5 rounded-full shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            Under 2 Minutes • One-Time Setup
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#0f172a]">
            Set Up ClassFocus Lock{" "}
            <span className="bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] bg-clip-text text-transparent">
              in 3 Easy Steps.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Follow this walkthrough to add your daily timetable, link the right study
            app, and configure the 5 standard Android permissions cleanly. Exact menu
            labels may differ slightly across Android versions and phone brands.
          </p>
        </section>

        {/* 3-Step Visual Setup Timeline */}
        <section className="space-y-6">
          {setupSteps.map((step, index) => (
            <article
              key={step.num}
              className={`p-6 sm:p-8 grid lg:grid-cols-12 gap-6 items-start ${
                index === 0 ? "card-3d-active" : "card-3d"
              }`}
            >
              {/* Left Number + Meta */}
              <div className="lg:col-span-4 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#3b82f6] to-[#2563eb] text-white font-extrabold flex items-center justify-center shadow-[0_4px_0_0_#1e40af] shrink-0">
                    {step.num}
                  </div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#2563eb] bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
                    {step.duration}
                  </span>
                </div>

                <h2 className="text-2xl font-extrabold text-[#0f172a] tracking-tight">
                  {step.title}
                </h2>

                <div className="bg-white/90 border border-slate-200/80 rounded-2xl px-4 py-3">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                    {step.miniLabel}
                  </p>
                  <p className="text-xs font-extrabold text-[#2563eb] mt-0.5">
                    {step.miniValue}
                  </p>
                </div>
              </div>

              {/* Right Description + Checklist */}
              <div className="lg:col-span-8 space-y-4">
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {step.summary}
                </p>

                <ul className="space-y-2.5">
                  {step.checklist.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 bg-[#f8fafe] border border-slate-200/80 rounded-2xl px-4 py-3 text-sm font-semibold text-slate-700"
                    >
                      <span className="w-5 h-5 rounded-lg bg-blue-100 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </section>

        {/* 5 Standard Android Permissions Section */}
        <section id="permissions" className="space-y-8 scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-[#2563eb] bg-blue-50 border border-blue-100 px-3.5 py-1.5 rounded-full">
                Standard Permissions Only
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0f172a]">
                Why Each Toggle Is Used
              </h2>
            </div>
            <p className="text-sm text-slate-500 max-w-sm">
              Data stays locally on your device. Read the full{" "}
              <Link href="/privacy" className="font-bold text-[#2563eb] hover:underline">
                Privacy Policy
              </Link>{" "}
              for details.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {permissions.map((perm) => (
              <article
                key={perm.name}
                className="card-3d p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-11 h-11 rounded-2xl bg-[#f4f7fb] border border-slate-200/80 flex items-center justify-center">
                      {perm.icon}
                    </div>
                    <span
                      className={`text-[11px] font-extrabold px-2.5 py-1 rounded-full border ${perm.levelTone}`}
                    >
                      {perm.level}
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold text-[#0f172a]">
                    {perm.name}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {perm.purpose}
                  </p>
                </div>

                <div className="bg-[#f4f7fb] border border-slate-200/80 rounded-2xl px-3.5 py-2.5">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                    Typical Menu Path
                  </p>
                  <p className="text-[11px] font-semibold text-slate-600 mt-0.5 leading-relaxed">
                    {perm.where}
                  </p>
                </div>
              </article>
            ))}

            {/* Info Card filling the 6th grid slot cleanly */}
            <article className="card-3d-active p-6 flex flex-col justify-between gap-4">
              <div className="space-y-2.5">
                <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
                  No Account Needed
                </span>
                <h3 className="text-lg font-extrabold text-[#0f172a]">
                  Privacy stays simple
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  ClassFocus Lock runs without sign-up, login walls, or ad SDKs.
                  Schedules and selected apps remain stored locally inside your phone.
                </p>
              </div>
              <Link
                href="/privacy"
                className="text-xs font-extrabold text-[#2563eb] hover:text-[#1d4ed8] inline-flex items-center gap-1"
              >
                Read Privacy Policy <span>→</span>
              </Link>
            </article>
          </div>
        </section>

        {/* Battery Optimization Tips by Android Brand */}
        <section className="card-3d p-6 sm:p-8 space-y-6">
          <div className="space-y-1.5 max-w-2xl">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#2563eb]">
              Smooth Background Reliability
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a]">
              Quick Battery Settings Tip
            </h2>
            <p className="text-sm text-slate-600">
              Some Android skins pause scheduled alarms aggressively. If a class lock
              or reminder behaves inconsistently, check the setting below for your
              phone (labels may vary by OS update).
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {deviceTips.map((item) => (
              <div
                key={item.brand}
                className="bg-[#f4f7fb] border border-slate-200/80 rounded-2xl p-5 space-y-2"
              >
                <h3 className="text-sm font-extrabold text-[#0f172a]">
                  {item.brand}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {item.tip}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Zero-JS Interactive FAQ Section */}
        <section className="space-y-6">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-[#2563eb] bg-blue-50 border border-blue-100 px-3.5 py-1.5 rounded-full">
              Common Questions
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0f172a]">
              Troubleshooting &amp; FAQ
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="card-3d group overflow-hidden open:border-blue-200"
              >
                <summary className="px-6 py-5 cursor-pointer list-none flex items-center justify-between gap-4 font-extrabold text-sm sm:text-base text-[#0f172a]">
                  <span>{faq.q}</span>
                  <span className="w-7 h-7 rounded-xl bg-[#f4f7fb] border border-slate-200 text-[#2563eb] flex items-center justify-center shrink-0 text-base transition-transform duration-200 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className="px-6 pb-5 pt-0 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                  <p className="pt-4">{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* Bottom Navigation CTA (No Download Embed Here) */}
        <section className="card-3d-active p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a]">
              Want to See Every Feature in Action?
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Review the full feature breakdown or replay the interactive 3D phone
              demo on the home page.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/features"
              className="btn-blue-3d px-6 py-3.5 text-sm font-extrabold inline-flex items-center gap-2"
            >
              View Features →
            </Link>
            <Link
              href="/#live-demo"
              className="card-3d px-5 py-3.5 text-sm font-extrabold text-slate-700 inline-flex items-center gap-2"
            >
              Replay 3D Demo
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
