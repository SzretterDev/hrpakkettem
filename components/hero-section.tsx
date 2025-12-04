import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative h-screen flex bg-gradient-to-r from-background to-primary-accent-background">
      {/* Left side: Header and buttons - 60% width */}
      <div className="w-[60%] flex flex-col justify-center items-center px-8 md:px-16 text-center z-10">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
          Topkwaliteit HR
        </h1>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8">
          Simpel geregeld in één pakket
        </h1>
        <div className="flex flex-col sm:flex-row gap-4">
          <Button asChild size="lg">
            <Link href="/pakketten">Bekijk Pakketten</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/contact">Neem Contact Op</Link>
          </Button>
        </div>
      </div>

      {/* Right side: Image - 40% width, hexagon shape */}
      <div className="w-[40%] flex items-center justify-center z-0">
        <div className="relative w-[500px] h-[500px]">
          {/* Hexagon shape */}
          <div
            className="absolute inset-0"
            style={{
              clipPath:
                "polygon(30% 0%, 70% 0%, 100% 50%, 70% 100%, 30% 100%, 0% 50%)",
            }}
          >
            <Image
              src="/hero-image-2.jpg"
              alt="HR Pakketten"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
