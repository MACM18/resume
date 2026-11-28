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
  // Shift each row's reveal threshold so sibling scenes enter in sequence.
  const progress = useTransform(scrollYProgress, (value) =>
    Math.max(0, Math.min(1, value - delay * 1.6)),
  );
  // Keep the scene visibly tied to scroll even when the OS asks for less motion.
  // In that mode, use a gentle fade and small drift instead of a large camera move.
  const opacity = useTransform(
    progress,
    [0, 0.2, 0.78, 1],
    reduceMotion ? [0.48, 1, 1, 0.48] : [0.12, 1, 1, 0.18],
  );
  const y = useTransform(
    progress,
    [0, 0.2, 0.78, 1],
    reduceMotion ? ["1.5vw", "0vw", "0vw", "-1.5vw"] : ["8vw", "0vw", "0vw", "-7vw"],
  );
  const scale = useTransform(progress, [0, 0.2, 0.78, 1], reduceMotion ? [1, 1, 1, 1] : [0.88, 1, 1, 0.92]);
  const rotate = useTransform(progress, [0, 0.2, 0.78, 1], reduceMotion ? [0, 0, 0, 0] : [3, 0, 0, -2.5]);

  return (
    <motion.div
      ref={ref}
      className={`scroll-story-frame ${className}`}
      style={{ opacity, y, scale, rotate }}
    >
      {children}
    </motion.div>
  );
}
