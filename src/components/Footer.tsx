import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/90 bg-white/80 backdrop-blur-md mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Brand Column */}
        <div className="space-y-3 lg:col-span-2">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#3b82f6] to-[#1d4ed8] text-white text-xs font-extrabold flex items-center justify-center shadow-sm">
              CF
            </span>
            <div>
              <p className="text-base font-extrabold text-[#0f172a] leading-tight">
                ClassFocus Lock
              </p>
              <p className="text-[11px] font-semibold text-slate-500">
                v5.0 • Offline-First Android Focus App
              </p>
            </div>
          </div>
          <p className="text-sm text-slate-600 max-w-md leading-relaxed">
            Built to help students attend scheduled online classes without
            social media distractions—while keeping urgent incoming phone calls
            allowed.
          </p>
        </div>

        {/* Navigation Column */}
        <div className="space-y-3">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm font-semibold text-slate-600">
            <li>
              <a href="#live-demo" className="hover:text-[#2563eb] transition-colors">
                Interactive 3D Demo
              </a>
            </li>
            <li>
              <a href="#download" className="hover:text-[#2563eb] transition-colors">
                Download v5.0 APK
              </a>
            </li>
            <li>
              <a href="#features" className="hover:text-[#2563eb] transition-colors">
                Core Features
              </a>
            </li>
            <li>
              <a href="#how-it-works" className="hover:text-[#2563eb] transition-colors">
                3-Step Setup Guide
              </a>
            </li>
          </ul>
        </div>

        {/* Legal & Info Column */}
        <div className="space-y-3">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
            Privacy &amp; Safety
          </h4>
          <ul className="space-y-2 text-sm font-semibold text-slate-600">
            <li>
              <Link href="/privacy" className="hover:text-[#2563eb] transition-colors">
                Privacy Policy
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
