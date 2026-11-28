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
  const y = useTransform(scrollYProgress, [0, 1], reducedMotion ? ["0vh", "-2vh"] : ["0vh", "-20vh"]);
  const opacity = useTransform(scrollYProgress, [0, 0.72, 1], reducedMotion ? [1, 0.94, 0.72] : [1, 0.86, 0.04]);
  const scale = useTransform(scrollYProgress, [0, 1], reducedMotion ? [1, 1] : [1, 0.9]);
  const rotateX = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [0, -4]);

  return (
    <motion.div
      ref={ref}
      className={`cinematic-opening-motion ${className}`}
      style={{ y, opacity, scale, rotateX, transformPerspective: 1400 }}
    >
      {children}
    </motion.div>
  );
}
