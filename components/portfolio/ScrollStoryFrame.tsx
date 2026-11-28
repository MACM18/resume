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
  // Keep each scene visibly tied to scroll. Reduced-motion mode keeps the same
  // reveal timing with smaller movement, rather than switching the scene off.
  const opacity = useTransform(
    progress,
    [0, 0.24, 0.72, 1],
    reduceMotion ? [0.36, 1, 1, 0.7] : [0.04, 1, 1, 0.08],
  );
  const y = useTransform(
    progress,
    [0, 0.24, 0.72, 1],
    reduceMotion ? ["1.5rem", "0rem", "0rem", "-1rem"] : ["15vh", "0vh", "0vh", "-12vh"],
  );
  const scale = useTransform(progress, [0, 0.24, 0.72, 1], reduceMotion ? [0.985, 1, 1, 0.99] : [0.78, 1, 1, 0.94]);
  const rotateX = useTransform(progress, [0, 0.24, 0.72, 1], reduceMotion ? [0.5, 0, 0, -0.5] : [9, 0, 0, -5]);
  const clipPath = useTransform(
    progress,
    [0, 0.24, 0.72, 1],
    reduceMotion
      ? ["inset(4% 0 4% 0)", "inset(0 0 0 0)", "inset(0 0 0 0)", "inset(3% 0 3% 0)"]
      : ["inset(12% 0 12% 0 round 1.5rem)", "inset(0 0 0 0 round 0rem)", "inset(0 0 0 0 round 0rem)", "inset(8% 0 8% 0 round 1.2rem)"],
  );

  return (
    <motion.div
      ref={ref}
      className={`scroll-story-frame ${className}`}
      style={{ opacity, y, scale, rotateX, clipPath }}
    >
      {children}
    </motion.div>
  );
}
