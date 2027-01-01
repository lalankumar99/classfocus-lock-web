import Link from "next/link";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import Footer from "../components/Footer";

const quickPages = [
  {
    title: "Explore All Features",
    desc: "Smart Study App Lock, Social Media Blacklist, Incoming Call Exception & more.",
    href: "/features",
    tag: "Features",
  },
  {
    title: "3-Step Setup Guide",
    desc: "Learn how to schedule classes, pick study apps & configure safe permissions.",
    href: "/guide",
    tag: "Guide",
  },
  {
    title: "Download v5.0 APK",
    desc: "Dedicated download hub with build specs, Android requirements & direct APK.",
    href: "/download",
    tag: "Download",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen hero-backdrop text-[#0f172a] selection:bg-blue-600/15 selection:text-blue-900">
      <Navbar />
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-8 pt-6 sm:pt-10 pb-12 space-y-16">
        <HeroSection />

        {/* Clean Navigation Cards to Separate Pages */}
        <section className="grid md:grid-cols-3 gap-6">
          {quickPages.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="card-3d p-6 sm:p-7 flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-2.5">
                <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider text-[#2563eb] bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
                  {item.tag}
                </span>
                <h2 className="text-xl font-extrabold text-[#0f172a] group-hover:text-[#2563eb] transition-colors">
                  {item.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
              <span className="text-xs font-extrabold text-[#2563eb] inline-flex items-center gap-1">
                Open Page <span className="group-hover:translate-x-1 transition-transform">→</span>
              </span>
            </Link>
          ))}
        </section>
      </main>
      <Footer />
    </div>
  );
}
