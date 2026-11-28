"use client";

import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { LuArrowUp as ArrowUp } from "react-icons/lu";
import { useState } from "react";

/** Persistent chapter reset; its ring tracks page progress and appears after leaving the opening. */
export function ScrollToTopButton() {
  const { scrollY, scrollYProgress } = useScroll();
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  useMotionValueEvent(scrollY, "change", (value) => setVisible(value > 420));
  const opacity = useTransform(scrollY, [240, 420], [0, 1]);
  const y = useTransform(scrollY, [240, 420], [18, 0]);
  const scale = useTransform(scrollY, [240, 420], [0.8, 1]);

  return (
    <motion.button
      type="button"
      aria-label="Back to the beginning"
      title="Back to the beginning"
      className="cinematic-back-to-top"
      style={{ opacity, y, scale, visibility: visible ? "visible" : "hidden" }}
      onClick={() => window.scrollTo({ top: 0, behavior: reducedMotion ? "instant" : "smooth" })}
    >
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <circle className="cinematic-back-to-top-track" cx="24" cy="24" r="21" />
        <motion.circle className="cinematic-back-to-top-progress" cx="24" cy="24" r="21" style={{ pathLength: scrollYProgress }} />
      </svg>
      <ArrowUp aria-hidden="true" size={19} />
    </motion.button>
  );
}
