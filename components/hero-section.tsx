"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import ShinyButton from "./button-cta";
import Copy from "@/components/copy";
import { useState, useEffect } from "react";
import FlipLink, { RevealLinks } from "./staggered-text";

const TypewriterText = ({
  text,
  active,
}: {
  text: string;
  active: boolean;
}) => {
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [hasStartedCycle, setHasStartedCycle] = useState(false);

  // Reset cleanly when the phrase changes while active to avoid mixed characters
  useEffect(() => {
    if (!active) return;
    setDisplayedText("");
    setIsDeleting(false);
    setHasStartedCycle(false);
  }, [text, active]);

  useEffect(() => {
    // When not active, show static text and stop any typing/deleting.
    if (!active) {
      setDisplayedText(text);
      setIsDeleting(false);
      return; // Skip scheduling while inactive
    }

    let timeout: NodeJS.Timeout;

    if (!isDeleting && displayedText.length < text.length) {
      timeout = setTimeout(() => {
        setHasStartedCycle(true);
        setDisplayedText(text.slice(0, displayedText.length + 1));
      }, 100);
    } else if (!isDeleting && displayedText.length === text.length) {
      timeout = setTimeout(() => {
        setHasStartedCycle(true);
        setIsDeleting(true);
      }, 3000);
    } else if (isDeleting && displayedText.length > 0) {
      timeout = setTimeout(() => {
        setDisplayedText(displayedText.slice(0, -1));
      }, 50);
    } else if (isDeleting && displayedText.length === 0) {
      setIsDeleting(false);
    }

    return () => clearTimeout(timeout);
  }, [active, displayedText, isDeleting, text]);

  return (
    <span className="text-extra-bold text-900">
      {displayedText}
      {active && hasStartedCycle && (
        <span className="animate-fast-blink">|</span>
      )}
    </span>
  );
};

export function HeroSection({
  timelineComplete,
}: {
  timelineComplete: boolean;
}) {
  const rotatingPhrases = [
    "strategische inzichten",
    "duurzame oplossingen",
    "bewezen expertise",
    "innovatieve aanpak",
    "betrouwbare ondersteuning",
  ];

  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [typingActive, setTypingActive] = useState(false);

  // Start typewriter 2s after GSAP timeline completes
  useEffect(() => {
    if (!timelineComplete) return;
    const t = setTimeout(() => setTypingActive(true), 3000);
    return () => clearTimeout(t);
  }, [timelineComplete]);
  // Skip the initial phrase when typing starts (it was shown statically)
  useEffect(() => {
    if (!typingActive) return;
    setCurrentPhraseIndex(1);
  }, [typingActive]);
  // Begin rotating phrases only once typing is active
  useEffect(() => {
    if (!typingActive) return;
    const interval = setInterval(() => {
      setCurrentPhraseIndex((prev) => (prev + 1) % rotatingPhrases.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [typingActive, rotatingPhrases.length]);

  return (
    <section className="relative h-screen flex items-center justify-center">
      <div className="hero-content flex flex-col justify-center items-center px-5 md:px-10 text-center z-10 max-w-4xl">
        <Copy delay={0.4}>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            <span className="relative inline-block ">Topkwaliteit HR</span>
          </h1>
        </Copy>
        <Copy delay={0.6}>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 whitespace-nowrap ">
            Simpel geregeld in één pakket
          </h1>
        </Copy>
        <Copy delay={0.8}>
          <p className="hero-paragraph text-xl md:text-xl lg:text-2xl text-foreground mb-8 font-400">
            <span className="">
              Versterk de organisatie en bouw aan de toekomst met{" "}
            </span>
            <span className="inline-block w-[280px] md:w-[320px] text-center whitespace-nowrap text-900">
              <TypewriterText
                text={rotatingPhrases[currentPhraseIndex]}
                active={typingActive}
                key={currentPhraseIndex}
              />
            </span>
          </p>
        </Copy>
        <div className="hero-buttons flex flex-col sm:flex-row gap-4 uppercase">
          <ShinyButton enableAnimation={true} text="Ontdek meer" />
        </div>
      </div>
    </section>
  );
}
