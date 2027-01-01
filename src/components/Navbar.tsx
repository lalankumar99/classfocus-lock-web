"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type MenuKey = "downloads" | "features" | "guide" | null;

const downloadLinks = [
  {
    title: "ClassFocus Lock v5.0 (APK)",
    desc: "Latest stable release • Android 8.0+",
    href: "/download",
    tag: "Recommended",
  },
  {
    title: "Install & Release Notes",
    desc: "What's new in v5.0 & 3-step APK installation",
    href: "/download",
  },
  {
    title: "Safe Android Permissions",
    desc: "Standard permissions & offline compatibility",
    href: "/guide#permissions",
  },
];

const featureLinks = [
  {
    title: "Smart Study App Picker",
    desc: "2-section auto-detect & search for coaching apps",
    href: "/features",
  },
  {
    title: "Strict Social Media Blacklist",
    desc: "Instagram, Facebook, Snapchat & X blocked permanently",
    href: "/features",
  },
  {
    title: "Incoming Calls Allowed",
    desc: "Never miss urgent phone calls during active class lock",
    href: "/features",
  },
  {
    title: "Persistent Class Reminders",
    desc: "High-priority alerts until you open your Study App",
    href: "/features",
  },
];

const guideLinks = [
  {
    title: "3-Step Quick Setup",
    desc: "Schedule class, pick study app, and start focusing",
    href: "/guide",
  },
  {
    title: "Permissions & Battery Tips",
    desc: "How to enable the 5 standard Android toggles",
    href: "/guide#permissions",
  },
  {
    title: "Interactive 3D Phone Demo",
    desc: "Watch live simulation of Instagram block & call handling",
    href: "/#live-demo",
  },
  {
    title: "Privacy Policy",
    desc: "100% local storage, zero login, zero tracking",
    href: "/privacy",
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<MenuKey>("features");
  const [scrolled, setScrolled] = useState(false);
  const [isInApp, setIsInApp] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  // Detect Android WebView to hide Download UI & top strip inside the app
  useEffect(() => {
    const ua = navigator.userAgent || "";
    const params = new URLSearchParams(window.location.search);
    const hasCookie = document.cookie.includes("cf_webview=1");
    if (
      /;\s*wv\)|ClassFocusApp/i.test(ua) ||
      params.get("inapp") === "1" ||
      hasCookie
    ) {
      setIsInApp(true);
    }
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const toggleMenu = (key: MenuKey) => {
    setOpenMenu((prev) => (prev === key ? null : key));
  };

  const closeAll = () => {
    setOpenMenu(null);
    setMobileOpen(false);
  };

  const isActive = (route: string) => pathname === route;

  return (
    <div ref={navRef} className="sticky top-0 z-50 w-full max-w-full">
      {/* Top Utility Bar (Hidden inside Android WebView for clean native feel) */}
      {!isInApp && (
        <div className="bg-[#0f172a] text-slate-200 border-b border-slate-800/80 overflow-hidden">
          <div className="max-w-7xl mx-auto px-3 sm:px-8 h-9 flex items-center justify-between gap-2 text-[11px] sm:text-xs font-medium">
            <div className="flex items-center gap-2 min-w-0">
              <span className="inline-flex items-center gap-1.5 text-emerald-400 font-bold shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                v5.0
              </span>
              <span className="text-slate-500 hidden sm:inline">|</span>
              <span className="text-slate-300 truncate">
                Offline-First Study Lock for Android
              </span>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <Link
                href="/#live-demo"
                onClick={closeAll}
                className="text-blue-300 hover:text-white transition-colors font-semibold whitespace-nowrap"
              >
                Live Demo
              </Link>
              <Link
                href="/privacy"
                onClick={closeAll}
                className="hidden sm:inline text-slate-300 hover:text-white transition-colors"
              >
                Privacy
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Main 3D Glass Navigation Bar */}
      <header
        className={`w-full transition-all duration-200 ${
          scrolled
            ? "bg-white/95 backdrop-blur-xl border-b border-slate-200/90 shadow-[0_12px_32px_-14px_rgba(15,23,42,0.16)]"
            : "bg-white/85 backdrop-blur-lg border-b border-slate-200/70 shadow-[0_4px_20px_-10px_rgba(15,23,42,0.08)]"
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-2 sm:gap-4 min-w-0">
          {/* Brand Identity (Mobile-safe min-w-0 so it never pushes viewport wider) */}
          <Link
            href="/"
            className="flex items-center gap-2.5 sm:gap-3 group min-w-0 flex-1 lg:flex-initial"
            onClick={closeAll}
          >
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-gradient-to-br from-[#3b82f6] via-[#2563eb] to-[#1d4ed8] flex items-center justify-center shadow-[0_3px_0_0_#1e40af,0_8px_16px_-6px_rgba(37,99,235,0.45)] group-hover:-translate-y-0.5 transition-transform shrink-0">
              <svg
                className="w-5 h-5 sm:w-6 sm:h-6 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            </div>
            <div className="leading-tight min-w-0">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-base sm:text-xl font-extrabold tracking-tight text-[#0f172a] truncate">
                  ClassFocus Lock
                </span>
                <span className="hidden xl:inline-block text-[10px] font-extrabold uppercase tracking-wider text-[#2563eb] bg-blue-50 border border-blue-200/80 px-2 py-0.5 rounded-full shrink-0">
                  v5.0
                </span>
              </div>
              <span className="hidden sm:block text-[11px] font-semibold text-slate-500 truncate">
                Distraction-Free Online Classes
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Tabs */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#f4f7fb] border border-slate-200/90 p-1.5 rounded-2xl shadow-inner shrink-0">
            {!isInApp && (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => toggleMenu("downloads")}
                  className={`px-4 py-2 rounded-xl text-sm font-bold inline-flex items-center gap-1.5 transition-all ${
                    openMenu === "downloads" || isActive("/download")
                      ? "bg-white text-[#2563eb] shadow-sm"
                      : "text-slate-700 hover:bg-white/80 hover:text-[#2563eb]"
                  }`}
                >
                  Downloads
                  <svg
                    className={`w-4 h-4 transition-transform duration-150 ${
                      openMenu === "downloads"
                        ? "rotate-180 text-[#2563eb]"
                        : "text-slate-400"
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {openMenu === "downloads" && (
                  <div className="absolute left-0 top-full mt-3 w-[360px] card-3d p-3 z-50">
                    <div className="bg-gradient-to-br from-[#eff6ff] to-white border border-blue-100 rounded-2xl p-4 mb-2.5">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#2563eb]">
                          Latest Android Build
                        </span>
                        <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/70 px-2 py-0.5 rounded-full">
                          Stable v5.0
                        </span>
                      </div>
                      <p className="text-sm font-extrabold text-[#0f172a]">
                        ClassFocus Lock v5.0 Release APK
                      </p>
                      <p className="text-xs text-slate-600 mt-1 mb-3">
                        Offline-first core, zero ads, no sign-up needed.
                      </p>
                      <Link
                        href="/download"
                        onClick={closeAll}
                        className="btn-blue-3d w-full py-2.5 px-4 text-xs font-bold inline-flex items-center justify-center gap-2"
                      >
                        Open Download Hub
                      </Link>
                    </div>

                    <div className="space-y-1">
                      {downloadLinks.map((item) => (
                        <Link
                          key={item.title}
                          href={item.href}
                          onClick={closeAll}
                          className="block rounded-xl px-3.5 py-2.5 hover:bg-blue-50/70 transition-colors"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-bold text-[#0f172a]">
                              {item.title}
                            </span>
                            {item.tag && (
                              <span className="text-[10px] font-extrabold text-[#2563eb] bg-blue-100/80 px-2 py-0.5 rounded-full">
                                {item.tag}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-500 mt-0.5">
                            {item.desc}
                          </p>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            <Link
              href="/#live-demo"
              onClick={closeAll}
              className="px-4 py-2 rounded-xl text-sm font-bold text-slate-700 hover:bg-white/80 hover:text-[#2563eb] inline-flex items-center gap-2 transition-all"
            >
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
              Live Demo
            </Link>

            <div className="relative">
              <button
                type="button"
                onClick={() => toggleMenu("features")}
                className={`px-4 py-2 rounded-xl text-sm font-bold inline-flex items-center gap-1.5 transition-all ${
                  openMenu === "features" || isActive("/features")
                    ? "bg-white text-[#2563eb] shadow-sm"
                    : "text-slate-700 hover:bg-white/80 hover:text-[#2563eb]"
                }`}
              >
                Features
                <svg
                  className={`w-4 h-4 transition-transform duration-150 ${
                    openMenu === "features"
                      ? "rotate-180 text-[#2563eb]"
                      : "text-slate-400"
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {openMenu === "features" && (
                <div className="absolute left-0 top-full mt-3 w-[340px] card-3d p-2.5 z-50 space-y-1">
                  {featureLinks.map((item) => (
                    <Link
                      key={item.title}
                      href={item.href}
                      onClick={closeAll}
                      className="block rounded-xl px-3.5 py-2.5 hover:bg-blue-50/70 transition-colors"
                    >
                      <span className="block text-sm font-bold text-[#0f172a]">
                        {item.title}
                      </span>
                      <span className="block text-xs text-slate-500 mt-0.5">
                        {item.desc}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() => toggleMenu("guide")}
                className={`px-4 py-2 rounded-xl text-sm font-bold inline-flex items-center gap-1.5 transition-all ${
                  openMenu === "guide" || isActive("/guide")
                    ? "bg-white text-[#2563eb] shadow-sm"
                    : "text-slate-700 hover:bg-white/80 hover:text-[#2563eb]"
                }`}
              >
                Guide
                <svg
                  className={`w-4 h-4 transition-transform duration-150 ${
                    openMenu === "guide"
                      ? "rotate-180 text-[#2563eb]"
                      : "text-slate-400"
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {openMenu === "guide" && (
                <div className="absolute right-0 top-full mt-3 w-[320px] card-3d p-2.5 z-50 space-y-1">
                  {guideLinks.map((item) => (
                    <Link
                      key={item.title}
                      href={item.href}
                      onClick={closeAll}
                      className="block rounded-xl px-3.5 py-2.5 hover:bg-blue-50/70 transition-colors"
                    >
                      <span className="block text-sm font-bold text-[#0f172a]">
                        {item.title}
                      </span>
                      <span className="block text-xs text-slate-500 mt-0.5">
                        {item.desc}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/privacy"
              onClick={closeAll}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                isActive("/privacy")
                  ? "bg-white text-[#2563eb] shadow-sm"
                  : "text-slate-700 hover:bg-white/80 hover:text-[#2563eb]"
              }`}
            >
              Privacy
            </Link>
          </nav>

          {/* Right CTA (Hidden in WebView) + Mobile Menu Button */}
          <div className="flex items-center gap-2 shrink-0">
            {!isInApp && (
              <Link
                href="/download"
                onClick={closeAll}
                className="btn-blue-3d px-3 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <svg
                  className="w-4 h-4 shrink-0"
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
                <span>Download</span>
              </Link>
            )}

            <button
              type="button"
              aria-label="Toggle Menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden w-10 h-10 rounded-xl bg-[#f4f7fb] border border-slate-200 flex items-center justify-center text-[#0f172a] hover:border-blue-300 hover:text-[#2563eb] transition-colors shrink-0"
            >
              {mobileOpen ? (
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
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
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
                    d="M4 7h16M4 12h16M4 17h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile & WebView Drawer Menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-200/80 bg-white/95 backdrop-blur-xl px-4 py-4 space-y-3 shadow-xl">
            <Link
              href="/#live-demo"
              onClick={closeAll}
              className="flex items-center justify-between w-full px-4 py-3 rounded-2xl bg-blue-50/70 border border-blue-100 text-sm font-extrabold text-[#2563eb]"
            >
              <span className="inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                Interactive 3D Phone Demo
              </span>
              <span>→</span>
            </Link>

            {!isInApp && (
              <div className="border border-slate-200/80 rounded-2xl overflow-hidden">
                <button
                  type="button"
                  onClick={() =>
                    setMobileAccordion((prev) =>
                      prev === "downloads" ? null : "downloads"
                    )
                  }
                  className="w-full px-4 py-3 bg-[#f8fafe] flex items-center justify-between text-sm font-extrabold text-[#0f172a]"
                >
                  <span>Downloads</span>
                  <span className="text-slate-400">
                    {mobileAccordion === "downloads" ? "−" : "+"}
                  </span>
                </button>
                {mobileAccordion === "downloads" && (
                  <div className="p-2 space-y-1 bg-white">
                    {downloadLinks.map((item) => (
                      <Link
                        key={item.title}
                        href={item.href}
                        onClick={closeAll}
                        className="block px-3 py-2 rounded-xl hover:bg-blue-50/60"
                      >
                        <span className="block text-sm font-bold text-[#0f172a]">
                          {item.title}
                        </span>
                        <span className="block text-xs text-slate-500">
                          {item.desc}
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="border border-slate-200/80 rounded-2xl overflow-hidden">
              <button
                type="button"
                onClick={() =>
                  setMobileAccordion((prev) =>
                    prev === "features" ? null : "features"
                  )
                }
                className="w-full px-4 py-3 bg-[#f8fafe] flex items-center justify-between text-sm font-extrabold text-[#0f172a]"
              >
                <span>Core Features</span>
                <span className="text-slate-400">
                  {mobileAccordion === "features" ? "−" : "+"}
                </span>
              </button>
              {mobileAccordion === "features" && (
                <div className="p-2 space-y-1 bg-white">
                  {featureLinks.map((item) => (
                    <Link
                      key={item.title}
                      href={item.href}
                      onClick={closeAll}
                      className="block px-3 py-2 rounded-xl hover:bg-blue-50/60"
                    >
                      <span className="block text-sm font-bold text-[#0f172a]">
                        {item.title}
                      </span>
                      <span className="block text-xs text-slate-500">
                        {item.desc}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="grid grid-cols-3 gap-2 pt-1">
              <Link
                href="/features"
                onClick={closeAll}
                className={`px-3 py-2.5 rounded-xl border text-center text-xs font-bold ${
                  isActive("/features")
                    ? "bg-blue-50 border-blue-200 text-[#2563eb]"
                    : "bg-[#f4f7fb] border-slate-200 text-slate-700"
                }`}
              >
                Features
              </Link>
              <Link
                href="/guide"
                onClick={closeAll}
                className={`px-3 py-2.5 rounded-xl border text-center text-xs font-bold ${
                  isActive("/guide")
                    ? "bg-blue-50 border-blue-200 text-[#2563eb]"
                    : "bg-[#f4f7fb] border-slate-200 text-slate-700"
                }`}
              >
                Setup Guide
              </Link>
              <Link
                href="/privacy"
                onClick={closeAll}
                className={`px-3 py-2.5 rounded-xl border text-center text-xs font-bold ${
                  isActive("/privacy")
                    ? "bg-blue-50 border-blue-200 text-[#2563eb]"
                    : "bg-[#f4f7fb] border-slate-200 text-slate-700"
                }`}
              >
                Privacy
              </Link>
            </div>
          </div>
        )}
      </header>
    </div>
  );
}
