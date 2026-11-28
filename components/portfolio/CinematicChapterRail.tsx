"use client";

import Link from "next/link";
import { motion, useScroll } from "framer-motion";
import { useEffect, useState } from "react";

const homeChapters = [
  ["intro", "Home"],
  ["proof", "Achievements"],
  ["experience", "Experience"],
  ["work", "Projects"],
  ["story", "About"],
  ["skills", "Skills"],
  ["contact", "Contact"],
] as const;

type Chapter = readonly [string, string];

/** A text-led chapter index for the long-form, scroll-driven homepage. */
export function CinematicChapterRail({ chapters = homeChapters }: { chapters?: readonly Chapter[] }) {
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
  }, [chapters]);

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="cinematic-page-progress"
        style={{ scaleY: scrollYProgress }}
      />
      <nav className="cinematic-chapter-rail" data-active-chapter={active} aria-label="Portfolio chapters">
        <motion.svg className="cinematic-chapter-thread" viewBox="0 0 100 1000" preserveAspectRatio="none" aria-hidden="true">
          <path className="cinematic-chapter-thread-track" d="M50 0 C50 70 85 70 85 145 S15 220 15 290 S82 365 82 435 S20 510 20 580 S80 655 80 725 S35 800 35 870 S50 930 50 1000" />
          <motion.path className="cinematic-chapter-thread-draw" d="M50 0 C50 70 85 70 85 145 S15 220 15 290 S82 365 82 435 S20 510 20 580 S80 655 80 725 S35 800 35 870 S50 930 50 1000" style={{ pathLength: scrollYProgress }} />
        </motion.svg>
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
