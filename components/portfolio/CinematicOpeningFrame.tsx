"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

/** Lets an opening shot's copy recede with the scene and return on reverse scroll. */
export function CinematicOpeningFrame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], reducedMotion ? ["0vh", "-4vh"] : ["0vh", "-34vh"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], reducedMotion ? [1, 0.94, 0.68] : [1, 0.74, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], reducedMotion ? [1, 0.98] : [1, 0.8]);
  const rotateX = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, -1] : [0, -8]);

  return (
    <motion.div
      ref={ref}
      className={`cinematic-opening-motion ${className}`}
      style={{ y, opacity, scale, rotateX, transformPerspective: 1400 }}
    >
      {children}
      <div className="cinematic-opening-timeline" aria-hidden="true">
        <motion.span style={{ scaleX: scrollYProgress }} />
      </div>
    </motion.div>
  );
}
