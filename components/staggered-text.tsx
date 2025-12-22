import React from "react";
import { motion } from "framer-motion";

export const RevealLinks = () => {
  return (
    <section className="grid h-screen place-content-center gap-2 gb-green-300 px-8 text-black">
      <FlipLink href="#features">Features</FlipLink>
      <FlipLink href="#pricing">Pricing</FlipLink>
      <FlipLink href="#about">About Us</FlipLink>
      <FlipLink href="#contact">Contact</FlipLink>
    </section>
  );
};

const FlipLink = ({ children, href }: { children: string; href: string }) => {
  const DURATION = 0.3;
  const STAGGER = 0.025;
  return (
    <motion.a
      initial="initial"
      whileHover="hovered"
      href={href}
      className="relative block overflow-hidden whitespace-nowrap text-4xl font-black uppercase"
    >
      <div>
        {children.split("").map((char, index) => (
          <motion.span
            className="inline-block"
            variants={{ initial: { y: 0 }, hovered: { y: "-100%" } }}
            transition={{
              duration: DURATION,
              delay: STAGGER * index,
              ease: "easeInOut",
            }}
            key={index}
          >
            {char}
          </motion.span>
        ))}
      </div>
      <div className="absolute inset-0">
        {children.split("").map((char, index) => (
          <motion.span
            className="inline-block"
            variants={{ initial: { y: "100%" }, hovered: { y: 0 } }}
            transition={{
              duration: DURATION,
              delay: STAGGER * index,
              ease: "easeInOut",
            }}
            key={index}
          >
            {char}
          </motion.span>
        ))}
      </div>
    </motion.a>
  );
};

export default FlipLink;
