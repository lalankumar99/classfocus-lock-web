"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type MenuKey = "downloads" | "features" | "guide" | null;

const downloadLinks = [
  {
    title: "ClassFocus Lock v5.0 (APK)",
    desc: "Latest stable release • Under 5 MB • Android 8.0+",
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
  const [mobileAccordion, setMobileAccordion] = useState<MenuKey>("downloads");
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  // Close menus automatically when route changes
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
    <div ref={navRef} className="sticky top-0 z-50 w-full">
      {/* Top Python.org-Style Utility Bar */}
      <div className="bg-[#0f172a] text-slate-200 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-9 flex items-center justify-between text-[11px] sm:text-xs font-medium">
          <div className="flex items-center gap-2.5 truncate">
            <span className="inline-flex items-center gap-1.5 text-emerald-400 font-bold shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              v5.0 Stable
            </span>
            <span className="text-slate-500 hidden sm:inline">|</span>
            <span className="text-slate-300 truncate hidden sm:inline">
              Offline-First Study Lock for Android • Under 5 MB • Incoming Calls Always Allowed
            </span>
            <span className="text-slate-300 truncate sm:hidden">
              Offline-First • Under 5 MB
            </span>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <Link
              href="/#live-demo"
              onClick={closeAll}
              className="text-blue-300 hover:text-white transition-colors font-semibold"
            >
              Watch Live Demo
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

      {/* Main 3D Glass Navigation Bar */}
      <header
        className={`w-full transition-all duration-200 ${
          scrolled
            ? "bg-white/90 backdrop-blur-xl border-b border-slate-200/90 shadow-[0_12px_32px_-14px_rgba(15,23,42,0.16)]"
            : "bg-white/80 backdrop-blur-lg border-b border-slate-200/70 shadow-[0_4px_20px_-10px_rgba(15,23,42,0.08)]"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-[72px] flex items-center justify-between gap-4">
          {/* Brand Identity */}
          <Link
            href="/"
            className="flex items-center gap-3 group shrink-0"
            onClick={closeAll}
          >
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#3b82f6] via-[#2563eb] to-[#1d4ed8] flex items-center justify-center shadow-[0_4px_0_0_#1e40af,0_10px_20px_-6px_rgba(37,99,235,0.45)] group-hover:-translate-y-0.5 transition-transform">
              <svg
                className="w-6 h-6 text-white"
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
            <div className="leading-tight">
              <div className="flex items-center gap-2">
                <span className="text-lg sm:text-xl font-extrabold tracking-tight text-[#0f172a]">
                  ClassFocus Lock
                </span>
                <span className="hidden xl:inline-block text-[10px] font-extrabold uppercase tracking-wider text-[#2563eb] bg-blue-50 border border-blue-200/80 px-2 py-0.5 rounded-full">
                  v5.0
                </span>
              </div>
              <span className="block text-[11px] font-semibold text-slate-500">
                Distraction-Free Online Classes
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Tabs (python.org style structured bar) */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#f4f7fb] border border-slate-200/90 p-1.5 rounded-2xl shadow-inner">
            {/* Downloads Dropdown */}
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
                        Under 5 MB
                      </span>
                    </div>
                    <p className="text-sm font-extrabold text-[#0f172a]">
                      ClassFocus Lock v5.0 Release APK
                    </p>
                    <p className="text-xs text-slate-600 mt-1 mb-3">
                      R8-minified, 100% offline core, zero ads, no sign-up needed.
                    </p>
                    <Link
                      href="/download"
                      onClick={closeAll}
                      className="btn-blue-3d w-full py-2.5 px-4 text-xs font-bold inline-flex items-center justify-center gap-2"
                    >
                      <svg
                        className="w-4 h-4"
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

            {/* Live Demo Direct Button */}
            <Link
              href="/#live-demo"
              onClick={closeAll}
              className={`px-4 py-2 rounded-xl text-sm font-bold inline-flex items-center gap-2 transition-all ${
                isActive("/")
                  ? "text-slate-800 hover:bg-white/80 hover:text-[#2563eb]"
                  : "text-slate-700 hover:bg-white/80 hover:text-[#2563eb]"
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
              Live Demo
            </Link>

            {/* Features Dropdown */}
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
                  <div className="pt-1.5 mt-1.5 border-t border-slate-100">
                    <Link
                      href="/features"
                      onClick={closeAll}
                      className="block text-center text-xs font-extrabold text-[#2563eb] py-2 rounded-xl hover:bg-blue-50 transition-colors"
                    >
                      View All Features →
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Guide & Docs Dropdown */}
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

          {/* Right CTA + Mobile Menu Button */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href="/download"
              onClick={closeAll}
              className="btn-blue-3d px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-bold inline-flex items-center gap-2"
            >
              <svg
                className="w-4 h-4"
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

            <button
              type="button"
              aria-label="Toggle Menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden w-11 h-11 rounded-2xl bg-[#f4f7fb] border border-slate-200 flex items-center justify-center text-[#0f172a] hover:border-blue-300 hover:text-[#2563eb] transition-colors"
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

            {/* Mobile Accordion: Downloads */}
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

            {/* Mobile Accordion: Features */}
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

            {/* Quick Bottom Links */}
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
