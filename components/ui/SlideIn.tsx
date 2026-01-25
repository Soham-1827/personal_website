"use client";

import { motion } from "framer-motion";

interface SlideInProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "left" | "right";
  duration?: number;
}

export function SlideIn({
  children,
  className,
  delay = 0,
  direction = "left",
  duration = 0.6,
}: SlideInProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        x: direction === "left" ? -100 : 100,
      }}
      animate={{
        opacity: 1,
        x: 0,
      }}
      transition={{
        duration,
        delay,
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
