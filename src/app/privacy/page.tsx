import Link from "next/link";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen hero-backdrop px-5 sm:px-8 py-12">
      <div className="max-w-3xl mx-auto space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-royal hover:underline"
        >
          ← Back to ClassFocus Lock
        </Link>

        <div className="card-3d p-8 sm:p-10 space-y-5">
          <h1 className="text-3xl font-extrabold text-ink">Privacy Policy</h1>
          <p className="text-slateSub leading-relaxed">
            ClassFocus Lock is built to run offline-first on your device. Your
            class schedules, selected study apps, and preferences are stored
            locally in device storage and are never uploaded or sold to any
            third party.
          </p>
          <p className="text-slateSub leading-relaxed">
            When an internet connection is available, the app fetches a tiny
            read-only JSON file solely to display a daily study focus tip and
            check whether a newer version of the app is available.
          </p>
          <p className="text-slateSub leading-relaxed">
            Standard Android permissions (Usage Access, Display Over Other Apps,
            Do Not Disturb / Notification Access, Exact Alarms, and Post
            Notifications) are used exclusively during your scheduled class
            hours to keep focus on your chosen study app while keeping incoming
            phone calls allowed.
          </p>
        </div>
      </div>
    </div>
  );
}
