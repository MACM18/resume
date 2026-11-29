"use client";

import Link from "next/link";
import { motion, useScroll } from "framer-motion";
import { useEffect, useMemo, useState, type CSSProperties } from "react";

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

function createThreadPath(count: number, horizontal = false) {
  const anchors = Array.from({ length: count }, (_, index) => (index + 0.5) * 1000 / count);
  const points = [0, ...anchors, 1000];
  const center = 50;
  return points.slice(1).reduce((path, end, index) => {
    const start = points[index];
    const distance = end - start;
    const side = index % 2 === 0 ? 1 : -1;
    const offset = count <= 1 ? 0 : 26;
    if (horizontal) {
      const y = (control: number) => center + control;
      return `${path} C${start + distance * 0.36} ${y(side * offset)}, ${start + distance * 0.64} ${y(side * offset)}, ${end} ${center}`;
    }
    const x = center + side * offset;
    return `${path} C${x} ${start + distance * 0.36}, ${x} ${start + distance * 0.64}, ${center} ${end}`;
  }, `M${horizontal ? 0 : center} ${horizontal ? center : 0}`);
}

/** A scroll-linked chapter index shared by the portfolio's long-form pages. */
export function CinematicChapterRail({ chapters = homeChapters }: { chapters?: readonly Chapter[] }) {
  const { scrollYProgress } = useScroll();
  const [active, setActive] = useState(chapters[0]?.[0] ?? "intro");
  const verticalPath = useMemo(() => createThreadPath(chapters.length), [chapters.length]);
  const horizontalPath = useMemo(() => createThreadPath(chapters.length, true), [chapters.length]);
  const activeIndex = Math.max(0, chapters.findIndex(([id]) => id === active));
  const chapterCount = String(chapters.length).padStart(2, "0");
  const railStyle = { "--chapter-count": chapters.length } as CSSProperties;

  useEffect(() => {
    const sections = chapters.map(([id]) => document.getElementById(id)).filter((section): section is HTMLElement => Boolean(section));
    if (!sections.length) return;

    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id);
    }, { rootMargin: "-25% 0px -55% 0px", threshold: [0, 0.1, 0.3, 0.6] });

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [chapters]);

  return (
    <nav
      className="cinematic-chapter-rail"
      data-active-chapter={active}
      aria-label="Portfolio chapters"
      style={railStyle}
    >
      <div className="cinematic-chapter-mobile-current" aria-hidden="true">
        <span>{String(activeIndex + 1).padStart(2, "0")} <i>/</i> {chapterCount}</span>
        <strong>{chapters[activeIndex]?.[1]}</strong>
      </div>
      <motion.svg className="cinematic-chapter-thread cinematic-chapter-thread--vertical" viewBox="0 0 100 1000" preserveAspectRatio="none" aria-hidden="true">
        <path className="cinematic-chapter-thread-track" d={verticalPath} />
        <motion.path className="cinematic-chapter-thread-draw" d={verticalPath} style={{ pathLength: scrollYProgress }} />
      </motion.svg>
      <motion.svg className="cinematic-chapter-thread cinematic-chapter-thread--horizontal" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">
        <path className="cinematic-chapter-thread-track" d={horizontalPath} />
        <motion.path className="cinematic-chapter-thread-draw" d={horizontalPath} style={{ pathLength: scrollYProgress }} />
      </motion.svg>
      {chapters.map(([id, label], index) => (
        <Link
          key={id}
          href={`#${id}`}
          aria-label={`Chapter ${index + 1}: ${label}`}
          aria-current={active === id ? "location" : undefined}
          className="cinematic-chapter-link"
          onClick={() => setActive(id)}
        >
          <span className="cinematic-chapter-number">{String(index + 1).padStart(2, "0")}</span>
          <span className="cinematic-chapter-label">{label}</span>
          <span className="cinematic-chapter-node" aria-hidden="true" />
        </Link>
      ))}
    </nav>
  );
}
