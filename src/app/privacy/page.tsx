import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — ClassFocus Lock",
  description:
    "How ClassFocus Lock protects your privacy with 100% local storage and safe standard Android permissions.",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen hero-backdrop px-4 sm:px-8 py-10 sm:py-14">
      <div className="max-w-3xl mx-auto space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563eb] hover:text-[#1d4ed8] transition-colors"
        >
          ← Back to ClassFocus Lock
        </Link>

        <article className="card-3d p-6 sm:p-10 space-y-7">
          <header className="space-y-2 border-b border-slate-200/80 pb-5">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#2563eb] bg-blue-50 px-3 py-1 rounded-full">
              Privacy-First
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight">
              Privacy Policy
            </h1>
            <p className="text-sm text-slate-500">
              Last updated: January 2027
            </p>
          </header>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#0f172a]">
              1. 100% Offline-First Local Storage
            </h2>
            <p className="text-slate-600 leading-relaxed">
              ClassFocus Lock is built to run offline-first on your device. Your
              class schedules, selected study apps, and preferences are stored
              locally on your phone and are never uploaded, tracked, or sold to
              any third party.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#0f172a]">
              2. Lightweight Read-Only Online Sync
            </h2>
            <p className="text-slate-600 leading-relaxed">
              When an internet connection is available, the app fetches a tiny
              read-only JSON file solely to display a daily study focus tip and
              check whether a newer version of the app is available. No personal
              or device data is sent during this check.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#0f172a]">
              3. Standard Android Permissions
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Standard Android permissions (Usage Access, Display Over Other
              Apps, Do Not Disturb / Notification Access, Exact Alarms, and Post
              Notifications) are used exclusively during your scheduled class
              hours to keep focus on your chosen study app, block social media
              distractions, and keep incoming phone calls allowed.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#0f172a]">
              4. Zero Accounts & Zero Ads
            </h2>
            <p className="text-slate-600 leading-relaxed">
              ClassFocus Lock does not require sign-up, login, or any personal
              information to work. There are no third-party ad SDKs or analytics
              trackers inside the app.
            </p>
          </section>
        </article>
      </div>
    </main>
  );
}
