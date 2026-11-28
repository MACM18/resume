"use client";

import Link from "next/link";
import { motion, useScroll } from "framer-motion";

const chapters = [
  ["intro", "Opening"],
  ["proof", "Perspective"],
  ["work", "Selected work"],
  ["story", "Story"],
  ["skills", "Craft"],
  ["contact", "Next scene"],
] as const;

/** A text-led chapter index for the long-form, scroll-driven homepage. */
export function CinematicChapterRail() {
  const { scrollYProgress } = useScroll();

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="cinematic-page-progress"
        style={{ scaleY: scrollYProgress }}
      />
      <nav className="cinematic-chapter-rail" aria-label="Portfolio chapters">
        {chapters.map(([id, label], index) => (
          <Link key={id} href={`#${id}`} className="cinematic-chapter-link">
            <span>{String(index + 1).padStart(2, "0")}</span>
            <span>{label}</span>
          </Link>
        ))}
      </nav>
    </>
  );
}
