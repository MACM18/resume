"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { scrollSceneActivity } from "@/components/portfolio/scrollSceneActivity";

function NarrativeBeat({
  paragraph,
  index,
  count,
  progress,
  reducedMotion,
}: {
  paragraph: string;
  index: number;
  count: number;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  reducedMotion: boolean;
}) {
  const active = useTransform(progress, (value) =>
    count === 1 ? Math.max(0, Math.min(1, value)) : scrollSceneActivity(value, index, count),
  );
  const opacity = useTransform(active, [0, 0.4, 1], reducedMotion ? [0.22, 0.82, 1] : [0, 0.68, 1]);
  const y = useTransform(active, [0, 1], reducedMotion ? ["1rem", "0rem"] : ["12vh", "0vh"]);
  const scale = useTransform(active, [0, 1], reducedMotion ? [0.99, 1] : [0.88, 1]);

  return (
    <motion.article style={{ opacity, y, scale }}>
      <span>{String(index + 1).padStart(2, "0")} <i>/</i> {String(count).padStart(2, "0")}</span>
      <p>{paragraph}</p>
    </motion.article>
  );
}

export function CinematicNarrativeSequence({
  paragraphs,
  chapter = "02",
  eyebrow = "The story",
  title = "The path that shaped the work.",
}: {
  paragraphs: string[];
  chapter?: string;
  eyebrow?: string;
  title?: string;
}) {
  const items = paragraphs.filter((paragraph) => paragraph.trim());
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const current = useTransform(scrollYProgress, (value) =>
    String(Math.min(items.length, Math.floor(value * items.length) + 1)).padStart(2, "0"),
  );
  const artScale = useTransform(scrollYProgress, [0, 1], reducedMotion ? [1.02, 1.05] : [1.03, 1.18]);
  const artX = useTransform(scrollYProgress, [0, 1], reducedMotion ? ["0vw", "-1vw"] : ["2vw", "-4vw"]);
  const artY = useTransform(scrollYProgress, [0, 1], reducedMotion ? ["1vh", "-1vh"] : ["5vh", "-6vh"]);

  if (items.length === 0) return null;

  return (
    <section
      ref={ref}
      className="cinematic-narrative"
      style={{ height: `${Math.max(180, items.length * 78)}svh` }}
      aria-label={title}
    >
      <div className="cinematic-narrative-stage">
        <motion.div className="cinematic-narrative-art" aria-hidden="true" style={{ scale: artScale, x: artX, y: artY }}>
          <Image src="/images/cinematic-story-v2.webp" alt="" fill sizes="100vw" quality={72} draggable={false} />
        </motion.div>
        <div className="cinematic-narrative-grade" aria-hidden="true" />
        <div className="cinematic-narrative-topline">
          <p><span>{chapter}</span> / {eyebrow}</p>
          <p><motion.span>{current}</motion.span> / {String(items.length).padStart(2, "0")}</p>
        </div>
        <header className="cinematic-narrative-heading">
          <p>{eyebrow}</p>
          <h2>{title}</h2>
        </header>
        <div className="cinematic-narrative-beats">
          {items.map((paragraph, index) => (
            <NarrativeBeat
              key={`${paragraph.slice(0, 28)}-${index}`}
              paragraph={paragraph}
              index={index}
              count={items.length}
              progress={scrollYProgress}
              reducedMotion={Boolean(reducedMotion)}
            />
          ))}
        </div>
        <div className="cinematic-narrative-footer">
          <span>{chapter} / 07 <i>—</i> The story</span>
          <span>Scroll to continue <b aria-hidden="true">↓</b></span>
        </div>
        <div className="cinematic-narrative-progress" aria-hidden="true"><motion.span style={{ scaleX: scrollYProgress }} /></div>
      </div>
    </section>
  );
}
