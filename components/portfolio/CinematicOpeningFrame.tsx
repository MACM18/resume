"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef, type ReactNode } from "react";

/** Lets an opening shot's copy recede with the scene and return on reverse scroll. */
export function CinematicOpeningFrame({
  children,
  className = "",
  progress,
}: {
  children: ReactNode;
  className?: string;
  progress?: MotionValue<number>;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const timeline = progress ?? scrollYProgress;
  // Keep the opening legible through the pinned scene handoff. A full fade and
  // large upward travel left an empty black frame just before the next chapter.
  const y = useTransform(timeline, [0, 1], reducedMotion ? ["0vh", "-2vh"] : ["0vh", "-10vh"]);
  const opacity = useTransform(timeline, [0, 0.78, 1], reducedMotion ? [1, 0.96, 0.82] : [1, 0.88, 0.58]);
  const scale = useTransform(timeline, [0, 1], reducedMotion ? [1, 0.99] : [1, 0.95]);
  const rotateX = useTransform(timeline, [0, 1], reducedMotion ? [0, 0] : [0, -2]);

  return (
    <motion.div
      ref={ref}
      className={`cinematic-opening-motion ${className}`}
      style={{ y, opacity, scale, rotateX, transformPerspective: 1400 }}
    >
      {children}
      <div className="cinematic-opening-timeline" aria-hidden="true">
        <motion.span style={{ scaleX: timeline }} />
      </div>
    </motion.div>
  );
}
