"use client";

import React, { useRef, ReactNode, ReactElement } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText);

interface AnimatedCopyProps {
  children: ReactNode;
  colorInitial?: string;
  colorAccent?: string;
  colorFinal?: string;
}

interface SplitTextRefs {
  wordSplit: SplitText;
  charSplit: SplitText;
}

export default function AnimatedCopy({
  children,
  colorInitial = "#dddddd",
  colorAccent = "#abff02",
  colorFinal = "#000000",
}: AnimatedCopyProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const splitRefs = useRef<SplitTextRefs[]>([]);
  const lastScrollProgress = useRef<number>(0);
  const colortTransitionTimers = useRef<Map<number, NodeJS.Timeout>>(new Map());
  const completeChars = useRef<Set<number>>(new Set());

  useGSAP(
    () => {
      if (!containerRef.current) return;

      splitRefs.current = [];
      lastScrollProgress.current = 0;
      colortTransitionTimers.current.clear();
      completeChars.current.clear();

      let elements = [];
      if (containerRef.current.hasAttribute("data-copy-wrapper")) {
        elements = Array.from(containerRef.current.children);
      } else {
        elements = [containerRef.current];
      }

      elements.forEach((element) => {
        const wordSplit = SplitText.create(element, {
          type: "words",
          wordClass: "word",
        });

        const charSplit = SplitText.create(wordSplit.words, {
          type: "chars",
          charClass: "char",
        });
        splitRefs.current.push({ wordSplit, charSplit });
      });

      const allChars = splitRefs.current.flatMap(
        ({ charSplit }) => charSplit.chars
      );

      gsap.set(allChars, { color: colorInitial });

      const scheduledFinalTransition = (char: Element, index: number) => {
        if (colortTransitionTimers.current.has(index)) {
          clearTimeout(colortTransitionTimers.current.get(index));
        }

        const timer = setTimeout(() => {
          if (!completeChars.current.has(index)) {
            gsap.to(char, {
              duration: 0.1,
              ease: "none",
              color: colorFinal,
              onComplete: () => {
                completeChars.current.add(index);
              },
            });
          }
          colortTransitionTimers.current.delete(index);
        }, 100);

        colortTransitionTimers.current.set(index, timer);
      };

      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top 90%",
        end: "top 10%",
        scrub: 1,
        onUpdate: (self) => {
          const progress = self.progress;
          const totalChars = allChars.length;
          const isScrollingDown = progress >= lastScrollProgress.current;
          const currentCharIndex = Math.floor(progress * totalChars);

          allChars.forEach((char, index) => {
            if (!isScrollingDown && index >= currentCharIndex) {
              if (colortTransitionTimers.current.has(index)) {
                clearTimeout(colortTransitionTimers.current.get(index));
                colortTransitionTimers.current.delete(index);
              }
              completeChars.current.delete(index);
              gsap.set(char, {color: colorInitial});
            }

            if (completeChars.current.has(index)) {
              return;
            }

            if (index <= currentCharIndex) {
              gsap.set(char, { color: colorAccent });
              if (!colortTransitionTimers.current.has(index)) {
                scheduledFinalTransition(char, index);
              } else {
                gsap.set(char, { color: colorInitial });
              }
            }
          });
          lastScrollProgress.current = progress;
        },
      });
    },
    {
      scope: containerRef,
      dependencies: [colorInitial, colorAccent, colorFinal],
    }
  );

  if (React.Children.count(children) === 1) {
    return (
      <div ref={containerRef} style={{ display: 'contents' }}>
        {children}
      </div>
    );
  }

  return (
    <div ref={containerRef} data-copy-wrapper="true">
      {children}
    </div>
  );
}
