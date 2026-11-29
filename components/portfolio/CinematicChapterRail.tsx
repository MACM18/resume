"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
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

/** A scroll-linked chapter index shared by the portfolio's long-form pages. */
export function CinematicChapterRail({ chapters = homeChapters }: { chapters?: readonly Chapter[] }) {
  const [active, setActive] = useState(chapters[0]?.[0] ?? "intro");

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
      setActive(section.id);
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
  }, [chapters]);

  return (
    <nav
      className="cinematic-chapter-rail"
      data-active-chapter={active}
      aria-label="Portfolio chapters"
    >
      {chapters.map(([id, label]) => (
        <Link
          key={id}
          href={`#${id}`}
          aria-label={`${label} section`}
          aria-current={active === id ? "location" : undefined}
          className="cinematic-chapter-link"
          onClick={(event) => { scrollToChapter(event, id); }}
        >
          <span className="cinematic-chapter-label">{label}</span>
          <span className="cinematic-chapter-node" aria-hidden="true" />
        </Link>
      ))}
    </nav>
  );
}
