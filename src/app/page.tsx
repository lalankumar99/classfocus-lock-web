import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import DownloadSection from "../components/DownloadSection";
import FeaturesAndGuide from "../components/FeaturesAndGuide";
import Footer from "../components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen hero-backdrop text-[#0f172a] selection:bg-blue-600/15 selection:text-blue-900">
      <Navbar />
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-8 pt-6 sm:pt-10 pb-8 space-y-24">
        <HeroSection />
        <DownloadSection />
        <FeaturesAndGuide />
      </main>
      <Footer />
    </div>
  );
}
