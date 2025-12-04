"use client";

import { motion } from "framer-motion";

const ShinyButton = () => {
  return (
    <motion.button
      initial={{ scale: 1 }}
      whileTap={{ scale: 0.97 }}
      className="px-6 py-3 rounded-md relative cursor-pointer overflow-hidden bg-[rgb(15,15,15)]"
      style={{
        background: `radial-gradient(circle at 50% 0%, rgba(250, 250, 250, 0.05) 0%, transparent 60%), rgb(15, 15, 15)`,
      }}
    >
      <motion.span
        className="text-white tracking-wide font-light h-full w-full block relative z-10"
        initial={{ "--x": "100%" } as any}
        animate={{ "--x": "-100%" } as any}
        transition={{
          repeat: Infinity,
          repeatType: "loop",
          repeatDelay: 1,
          duration: 2,
        }}
        style={
          {
            maskImage: `linear-gradient(-75deg, white calc(var(--x) + 20%), transparent calc(var(--x) + 30%), white calc(var(--x) + 100%))`,
            WebkitMaskImage: `linear-gradient(-75deg, white calc(var(--x) + 20%), transparent calc(var(--x) + 30%), white calc(var(--x) + 100%))`,
          } as React.CSSProperties
        }
      >
        Start now
      </motion.span>
      <motion.span
        className="block absolute inset-0 rounded-md p-px z-0"
        initial={{ "--x": "100%" } as any}
        animate={{ "--x": "-100%" } as any}
        transition={{
          repeat: Infinity,
          repeatType: "loop",
          repeatDelay: 1,
          duration: 2,
        }}
        style={
          {
            backgroundImage: `linear-gradient(-75deg, rgba(255, 255, 255, 0.1) calc(var(--x) + 20%), rgba(255, 255, 255, 0.5) calc(var(--x) + 25%), rgba(255, 255, 255, 0.1) calc(var(--x) + 100%))`,
            mask: `linear-gradient(black, black) content-box, linear-gradient(black, black)`,
            WebkitMask: `linear-gradient(black, black) content-box, linear-gradient(black, black)`,
            maskComposite: "exclude",
            WebkitMaskComposite: "xor",
          } as React.CSSProperties
        }
      />
    </motion.button>
  );
};

export default ShinyButton;
