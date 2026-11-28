"use client";

import Link from "next/link";
import { motion, useScroll } from "framer-motion";
import { useEffect, useState } from "react";

const chapters = [
  ["intro", "Opening"],
  ["proof", "Perspective"],
  ["experience", "Practice"],
  ["work", "Selected work"],
  ["story", "Story"],
  ["skills", "Craft"],
  ["contact", "Next scene"],
] as const;

/** A text-led chapter index for the long-form, scroll-driven homepage. */
export function CinematicChapterRail() {
  const { scrollYProgress } = useScroll();
  const [active, setActive] = useState("intro");

  useEffect(() => {
    const sections = chapters.map(([id]) => document.getElementById(id)).filter((section): section is HTMLElement => Boolean(section));
    if (!sections.length) return;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id);
    }, { rootMargin: "-25% 0px -55% 0px", threshold: [0, 0.1, 0.3, 0.6] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="cinematic-page-progress"
        style={{ scaleY: scrollYProgress }}
      />
      <svg className="cinematic-chapter-thread" viewBox="0 0 48 1000" preserveAspectRatio="none" aria-hidden="true">
        <path className="cinematic-chapter-thread-base" d="M24 0 C24 38 9 48 9 86 S39 132 39 170 S9 216 9 254 S39 300 39 338 S9 384 9 422 S39 468 39 506 S9 552 9 590 S39 636 39 674 S9 720 9 758 S39 804 39 842 S24 890 24 1000" />
        <motion.path className="cinematic-chapter-thread-progress" d="M24 0 C24 38 9 48 9 86 S39 132 39 170 S9 216 9 254 S39 300 39 338 S9 384 9 422 S39 468 39 506 S9 552 9 590 S39 636 39 674 S9 720 9 758 S39 804 39 842 S24 890 24 1000" style={{ pathLength: scrollYProgress }} />
      </svg>
      <nav className="cinematic-chapter-rail" aria-label="Portfolio chapters">
        {chapters.map(([id, label], index) => (
          <Link key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined} className="cinematic-chapter-link">
            <span>{String(index + 1).padStart(2, "0")}</span>
            <span>{label}</span>
          </Link>
        ))}
      </nav>
    </>
  );
}
