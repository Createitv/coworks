import { Navigation } from "@/components/navigation/Navigation";
import { Footer } from "@/components/navigation/Footer";
import { HeroSection } from "@/components/landing/HeroSection";
import { HomeGuide } from "@/components/landing/HomeGuide";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#faf9f5] text-[#141413] dark:bg-[#141413] dark:text-[#faf9f5]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 focus:rounded-lg focus:bg-[#d97757] focus:px-3 focus:py-2 focus:text-[#faf9f5]"
      >
        Skip to content
      </a>
      <Navigation />
      <main id="main-content">
        <HeroSection />
        <HomeGuide />
      </main>
      <Footer />
    </div>
  );
}
