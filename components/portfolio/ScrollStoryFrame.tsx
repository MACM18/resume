"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

/** Scrubs the reveal with viewport position, so scrolling back reverses it. */
export function ScrollStoryFrame({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 92%", "end 8%"],
  });
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.78, 1], [0.12, 1, 1, 0.18]);
  const y = useTransform(scrollYProgress, [0, 0.2, 0.78, 1], ["8vw", "0vw", "0vw", "-7vw"]);
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.78, 1], [0.88, 1, 1, 0.92]);
  const rotate = useTransform(scrollYProgress, [0, 0.2, 0.78, 1], [3, 0, 0, -2.5]);

  return (
    <motion.div
      ref={ref}
      className={`scroll-story-frame ${className}`}
      style={reduceMotion ? undefined : { opacity, y, scale, rotate }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}
