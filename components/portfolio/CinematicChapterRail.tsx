"use client";

import Link from "next/link";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { scrollToChapter } from "@/lib/scroll-to-chapter";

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
  const [active, setActive] = useState(chapters[0]?.[0] ?? "intro");
  const threadProgress = useMotionValue(0);
  const smoothThreadProgress = useSpring(threadProgress, { stiffness: 120, damping: 30, mass: 0.35 });
  const verticalPath = useMemo(() => createThreadPath(chapters.length), [chapters.length]);
  const horizontalPath = useMemo(() => createThreadPath(chapters.length, true), [chapters.length]);
  const activeIndex = Math.max(0, chapters.findIndex(([id]) => id === active));
  const chapterCount = String(chapters.length).padStart(2, "0");
  const railStyle = { "--chapter-count": chapters.length } as CSSProperties;

  useEffect(() => {
    let frame = 0;
    const updatePosition = () => {
      frame = 0;
      // The project chapter switches from a server-rendered phone list to a
      // desktop reel after hydration. Resolve live elements, not stale nodes.
      const sections = chapters.map(([id]) => document.getElementById(id)).filter((section): section is HTMLElement => Boolean(section));
      if (!sections.length) return;
      // A chapter changes after its next scene has largely replaced it.
      // The project reel stays sticky while it leaves the viewport, so a
      // halfway marker can mark About before the last project has gone.
      const marker = window.innerHeight * 0.18;
      let index = 0;
      for (let candidate = 1; candidate < sections.length; candidate += 1) {
        if (sections[candidate].getBoundingClientRect().top <= marker) index = candidate;
        else break;
      }
      const section = sections[index];
      const bounds = section.getBoundingClientRect();
      let localProgress = Math.max(0, Math.min(1, (marker - bounds.top) / Math.max(bounds.height, 1)));
      // Keep the thread at Projects throughout the sticky project reel.
      if (section.id === "work" && bounds.height > window.innerHeight * 2) {
        localProgress = 0;
      }
      setActive(section.id);
      // Advance one chapter segment at a time. Tall pinned scenes therefore
      // cannot draw the rail through several chapters while they are active.
      threadProgress.set((index + localProgress) / sections.length);
    };
    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updatePosition);
    };

    updatePosition();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [chapters, threadProgress]);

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
        <motion.path className="cinematic-chapter-thread-draw" d={verticalPath} style={{ pathLength: smoothThreadProgress }} />
      </motion.svg>
      <motion.svg className="cinematic-chapter-thread cinematic-chapter-thread--horizontal" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">
        <path className="cinematic-chapter-thread-track" d={horizontalPath} />
        <motion.path className="cinematic-chapter-thread-draw" d={horizontalPath} style={{ pathLength: smoothThreadProgress }} />
      </motion.svg>
      {chapters.map(([id, label], index) => (
        <Link
          key={id}
          href={`#${id}`}
          aria-label={`Chapter ${index + 1}: ${label}`}
          aria-current={active === id ? "location" : undefined}
          className="cinematic-chapter-link"
          onClick={(event) => { scrollToChapter(event, id); }}
        >
          <span className="cinematic-chapter-number">{String(index + 1).padStart(2, "0")}</span>
          <span className="cinematic-chapter-label">{label}</span>
          <span className="cinematic-chapter-node" aria-hidden="true" />
        </Link>
      ))}
    </nav>
  );
}
