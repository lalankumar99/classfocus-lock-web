import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/90 bg-white/85 backdrop-blur-md mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Brand Column */}
        <div className="space-y-3.5 lg:col-span-2">
          <Link href="/" className="inline-flex items-center gap-3 group">
            <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#3b82f6] via-[#2563eb] to-[#1d4ed8] text-white flex items-center justify-center shadow-[0_3px_0_0_#1e40af] group-hover:-translate-y-0.5 transition-transform">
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
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            </span>
            <div>
              <p className="text-base font-extrabold text-[#0f172a] leading-tight group-hover:text-[#2563eb] transition-colors">
                ClassFocus Lock
              </p>
              <p className="text-[11px] font-semibold text-slate-500">
                v5.0 • Offline-First Android Focus App
              </p>
            </div>
          </Link>

          <p className="text-sm text-slate-600 max-w-md leading-relaxed">
            Built to help students attend scheduled online classes without
            social media distractions—while keeping urgent incoming phone calls
            allowed.
          </p>
        </div>

        {/* Navigation Column */}
        <div className="space-y-3">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
            Explore Pages
          </h4>
          <ul className="space-y-2.5 text-sm font-semibold text-slate-600">
            <li>
              <Link
                href="/#live-demo"
                className="hover:text-[#2563eb] transition-colors"
              >
                Interactive 3D Demo
              </Link>
            </li>
            <li>
              <Link
                href="/features"
                className="hover:text-[#2563eb] transition-colors"
              >
                Core Features
              </Link>
            </li>
            <li>
              <Link
                href="/guide"
                className="hover:text-[#2563eb] transition-colors"
              >
                3-Step Setup Guide
              </Link>
            </li>
            <li>
              <Link
                href="/download"
                className="hover:text-[#2563eb] transition-colors"
              >
                Download v5.0 APK
              </Link>
            </li>
          </ul>
        </div>

        {/* Legal & Info Column */}
        <div className="space-y-3">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
            Privacy &amp; Safety
          </h4>
          <ul className="space-y-2.5 text-sm font-semibold text-slate-600">
            <li>
              <Link
                href="/privacy"
                className="hover:text-[#2563eb] transition-colors"
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link
                href="/guide#permissions"
                className="hover:text-[#2563eb] transition-colors"
              >
                Standard Permissions
              </Link>
            </li>
            <li>
              <span className="text-slate-500">100% Local Storage</span>
            </li>
            <li>
              <span className="text-slate-500">Zero Ads • Zero Login</span>
            </li>
            {/* TODO: You can unlock/add GitHub or Support links here later */}
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-200/80 py-5 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-semibold text-slate-500">
          <p>© 2027 ClassFocus Lock. All rights reserved.</p>
          <p>Lightweight Native Android App • Under 5 MB</p>
        </div>
      </div>
    </footer>
  );
}
