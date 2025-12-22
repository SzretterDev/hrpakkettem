"use client";

import { useEffect, useState, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MainNav } from "@/components/main-nav";
import { HeroSection } from "@/components/hero-section";
import ShinyButton from "@/components/button-cta";
import AnimatedCopy from "@/components/animated-copy";

import { ReactLenis } from "lenis/react";

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const [timelineComplete, setTimelineComplete] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const heroBgRef = useRef<HTMLDivElement>(null);
  const headerInnerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Set initial state for buttons to be invisible and at the bottom
    // We also set transition to "none" to prevent CSS transition conflicts during animation
    gsap.set(".hero-buttons > *", { opacity: 0, y: 50, transition: "none" });

    // Create a timeline for sequential animations
    const tl = gsap.timeline({
      onComplete: () => setTimelineComplete(true),
    });

    // 1. Animate navbar from top
    tl.set("header", { opacity: 0, y: -100 })
      .from(
        "header",
        {
          duration: 2,
          scale: 0.8,
          opacity: 0,
          y: -100,
          ease: "power3.out",
        },
        0
      ) // Start at time 0.3

      .from(
        ".hero-bg-inner",
        {
          duration: 3,
          scale: 1.1,
          ease: "power3.out",
        },
        0
      )

      // .from(
      //   ".hero-overlay",
      //   {
      //     duration: 3,
      //     opacity: 0,
      //     ease: "power3.out",
      //   },
      //   0
      // )

      // 2. Animate CTA buttons
      .to(
        ".hero-buttons > *",
        {
          duration: 1.5,
          y: 0,
          opacity: 1,
          ease: "power3.out",
          clearProps: "all", // Clear inline styles after animation to restore CSS hover effects
        },
        1
      ); // Start 0.9s after navbar
  }, []);

  // Scroll-triggered animation for hero scale effect and navbar transformation
  useGSAP(
    () => {
      if (!heroBgRef.current || !heroRef.current || !timelineComplete) return;

      gsap.fromTo(
        ".hero-bg-inner",
        {
          scale: 1, // Explicitly start from scale 1
        },
        {
          scale: 0.7,
          borderRadius: "50px",
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1, // Smooth scrubbing
          },
        }
      );

      // Separate animation for opacity to fade at the end
      gsap.to(".hero-bg-inner", {
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: heroBgRef.current,
          start: "60% top",
          end: "bottom top",
          scrub: 1,
        },
      });

      // Navbar inner container narrowing and background
      if (headerInnerRef.current) {
        gsap.fromTo(
          headerInnerRef.current,
          {
            maxWidth: "100%",
            // backdropFilter: "blur(4px)",
            backgroundColor: "rgba(248, 250, 252, 0)",
            boxShadow: "none",
          },
          {
            maxWidth: "900px",
            backdropFilter: "blur(16px)",
            backgroundColor: "rgba(15, 23, 42, 0.8)",
            boxShadow:
              "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
            ease: "none",
            scrollTrigger: {
              trigger: heroBgRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      }
    },
    { scope: heroRef, dependencies: [timelineComplete] } // Wait for initial animation to complete
  );

  return (
    <ReactLenis root>
      {/* Fixed navbar - outside of scaling container */}
      <header className="fixed top-0 left-0 right-0 z-50 px-8 py-4">
        <div
          ref={headerInnerRef}
          className="navbar-inner mx-auto max-w-full px-8 py-2 rounded-full flex items-center justify-between"
        >
          <MainNav enableShinyAnimation={timelineComplete} />
        </div>
      </header>

      <div ref={heroRef} className="relative">
        {/* Hero section with scroll effect */}
        <div
          ref={heroBgRef}
          className="sticky top-0 h-screen w-full flex items-center justify-center"
        >
          {/* Inner container that scales - background + content */}
          <div
            className="hero-bg-inner absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat overflow-hidden"
            style={{
              backgroundImage: "url('/hero-image.webp')",
            }}
          >
            {/* Gradient overlay - darker on sides, lighter in center */}
            <div
              className="hero-overlay absolute inset-0 z-0"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.4) 5%, rgba(0,0,0,0.45) 10%, rgba(0,0,0,0.5) 15%,rgba(0,0,0,0.55) 20%, rgba(0,0,0,0.9) 100%)",
              }}
            ></div>

            <main className="relative z-10 h-full flex items-center justify-center">
              <HeroSection timelineComplete={timelineComplete} />
            </main>
          </div>
        </div>

        {/* Content revealed underneath */}
        <div className="relative z-20 bg-background">
          {/* Scroll-triggered text reveal section */}
          <section className="min-h-[200vh] flex items-center justify-center py-32 bg-background">
            <div className="sticky top-1/2 -translate-y-1/2">
              <h2 className="scroll-text text-center px-8 text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-tight max-w-6xl mx-auto">
                Elke oplossing is ontworpen met zorg en precisie.
                Professionaliteit en kwaliteit vormen de kern van de
                samenwerking.
              </h2>
            </div>
          </section>

          <div className="container mx-auto px-4 py-24">
            <div className="max-w-6xl mx-auto text-center space-y-8">
              <AnimatedCopy>
                <p className="text-xl md:text-2xl lg:text-3xl text-muted-foreground">
                  Het resultaat is een pakket dat organisaties versterkt en
                  vertrouwen uitstraalt.
                </p>
              </AnimatedCopy>
              {/* Example content cards */}
              <div className="grid md:grid-cols-3 gap-8 pt-12">
                <div className="p-6 border rounded-lg bg-card">
                  <h3 className="text-2xl font-semibold mb-4">
                    Strategisch HR-advies
                  </h3>
                  <p className="text-muted-foreground">
                    Professioneel advies voor optimale HR-strategie
                  </p>
                </div>
                <div className="p-6 border rounded-lg bg-card">
                  <h3 className="text-2xl font-semibold mb-4">Recruitment</h3>
                  <p className="text-muted-foreground">
                    Vind de perfecte match voor uw organisatie
                  </p>
                </div>
                <div className="p-6 border rounded-lg bg-card">
                  <h3 className="text-2xl font-semibold mb-4">Ontwikkeling</h3>
                  <p className="text-muted-foreground">
                    Investeer in groei en ontwikkeling van uw team
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ReactLenis>
  );
}
