import { MainNav } from "@/components/main-nav";
import { HeroSection } from "@/components/hero-section";
import { FeatureCards } from "@/components/feature-cards";

export default function Home() {
  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/70 backdrop-blur-sm border-b border-border/50">
        <div className="container mx-auto px-4 py-4">
          <MainNav />
        </div>
      </header>

      <main>
        <HeroSection />
        {/* <FeatureCards /> */}
      </main>
    </>
  );
}
