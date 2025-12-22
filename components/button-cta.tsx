"use client";

import { motion } from "framer-motion";

const ShinyButton = ({ enableAnimation = false, text = "Login" }: { enableAnimation?: boolean; text?: string }) => {
  return (
    <motion.button
      initial={{ scale: 1 }}
      whileTap={{ scale: 0.95 }}
      className="px-6 py-2 rounded-md relative cursor-pointer overflow-hidden bg-primary hover:scale-105 transition-transform duration-300"
      style={{
        background: `radial-gradient(circle at 50% 0%, rgba(250, 250, 250, 0.1) 0%, transparent 60%), var(--primary)`,
      }}
    >
      <span className="text-white tracking-wide h-full w-full block relative z-10">
        {text}
      </span>
      {enableAnimation && (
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
              backgroundImage: `linear-gradient(-75deg, rgba(255, 255, 255, 0.2) calc(var(--x) + 20%), rgba(255, 255, 255, 0.8) calc(var(--x) + 25%), rgba(255, 255, 255, 0.2) calc(var(--x) + 100%))`,
              mask: `linear-gradient(black, black) content-box, linear-gradient(black, black)`,
              WebkitMask: `linear-gradient(black, black) content-box, linear-gradient(black, black)`,
              maskComposite: "exclude",
              WebkitMaskComposite: "xor",
            } as React.CSSProperties
          }
        />
      )}
    </motion.button>
  );
};

export default ShinyButton;
