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
  const words = paragraph.trim().split(/\s+/);
  const reverse = index % 2 === 1;

  return (
    <motion.article style={{ opacity, y, scale }}>
      <span>{String(index + 1).padStart(2, "0")} <i>/</i> {String(count).padStart(2, "0")}</span>
      <p aria-label={paragraph}>
        {words.map((word, wordIndex) => (
          <NarrativeWord
            key={`${word}-${wordIndex}`}
            word={word}
            index={wordIndex}
            count={words.length}
            progress={active}
            reverse={reverse}
            reducedMotion={reducedMotion}
          />
        ))}
      </p>
    </motion.article>
  );
}

function NarrativeWord({
  word,
  index,
  count,
  progress,
  reverse,
  reducedMotion,
}: {
  word: string;
  index: number;
  count: number;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  reverse: boolean;
  reducedMotion: boolean;
}) {
  const start = 0.1 + (index / Math.max(count - 1, 1)) * 0.58;
  const settle = Math.min(0.96, start + 0.1);
  const opacity = useTransform(progress, [0, start, settle, 1], [0, 0.24, 1, 1]);
  const x = useTransform(progress, [0, start, settle, 1], reducedMotion ? ["0.35rem", "0.15rem", "0rem", "0rem"] : [reverse ? "-4vw" : "4vw", reverse ? "-1vw" : "1vw", "0vw", "0vw"]);
  const y = useTransform(progress, [0, start, settle, 1], reducedMotion ? [".2rem", ".1rem", "0rem", "0rem"] : ["3vh", "1vh", "0vh", "0vh"]);
  const rotate = useTransform(progress, [0, start, settle, 1], reducedMotion ? [0, 0, 0, 0] : [reverse ? -8 : 8, reverse ? -2 : 2, 0, 0]);
  const blur = useTransform(progress, [0, start, settle, 1], reducedMotion ? ["1px", "1px", "0px", "0px"] : ["12px", "6px", "0px", "0px"]);

  return <motion.span className="cinematic-narrative-word" style={{ opacity, x, y, rotate, filter: blur }}>{word}{index < count - 1 ? " " : ""}</motion.span>;
}

export function CinematicNarrativeSequence({
  paragraphs,
  id = "story",
  chapter = "02",
  eyebrow = "The story",
  title = "The path that shaped the work.",
}: {
  paragraphs: string[];
  id?: string;
  chapter?: string;
  eyebrow?: string;
  title?: string;
}) {
  const items = paragraphs.filter((paragraph) => paragraph.trim());
  if (items.length === 0) return null;
  return <CinematicNarrativeScene paragraphs={items} id={id} chapter={chapter} eyebrow={eyebrow} title={title} />;
}

function CinematicNarrativeScene({
  paragraphs,
  id,
  chapter,
  eyebrow,
  title,
}: {
  paragraphs: string[];
  id: string;
  chapter: string;
  eyebrow: string;
  title: string;
}) {
  const items = paragraphs;
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const current = useTransform(scrollYProgress, (value) =>
    String(Math.min(items.length, Math.floor(value * items.length) + 1)).padStart(2, "0"),
  );
  const artScale = useTransform(scrollYProgress, [0, 1], reducedMotion ? [1.02, 1.05] : [1.03, 1.18]);
  const artX = useTransform(scrollYProgress, [0, 1], reducedMotion ? ["0vw", "-1vw"] : ["5vw", "-6vw"]);
  const artY = useTransform(scrollYProgress, [0, 1], reducedMotion ? ["1vh", "-1vh"] : ["7vh", "-8vh"]);
  const headingY = useTransform(scrollYProgress, [0, 0.12, 0.3, 1], reducedMotion ? ["0rem", "0rem", "-1rem", "-1rem"] : ["0vh", "-2vh", "-15vh", "-18vh"]);
  const headingOpacity = useTransform(scrollYProgress, [0, 0.12, 0.28, 0.48], reducedMotion ? [1, 1, 0.8, 0.7] : [1, 0.9, 0.2, 0]);
  const lightX = useTransform(scrollYProgress, [0, 1], reducedMotion ? ["-10vw", "10vw"] : ["-70vw", "70vw"]);
  const lightOpacity = useTransform(scrollYProgress, [0, 0.15, 0.7, 1], reducedMotion ? [0, 0.1, 0.1, 0] : [0, 0.7, 0.24, 0]);

  return (
    <section
      ref={ref}
      id={id}
      data-chapter={id}
      className="cinematic-narrative"
      style={{ height: `${Math.max(190, items.length * 84)}svh` }}
      aria-label={title}
    >
      <div className="cinematic-narrative-stage">
        <motion.div className="cinematic-narrative-art" aria-hidden="true" style={{ scale: artScale, x: artX, y: artY }}>
          <Image src="/images/cinematic-scroll-atmosphere-v1.webp" alt="" fill sizes="100vw" quality={74} draggable={false} />
        </motion.div>
        <div className="cinematic-narrative-grade" aria-hidden="true" />
        <motion.div className="cinematic-narrative-light" aria-hidden="true" style={{ x: lightX, opacity: lightOpacity }} />
        <div className="cinematic-narrative-topline">
          <p><span>{chapter}</span> / {eyebrow}</p>
          <p><motion.span>{current}</motion.span> / {String(items.length).padStart(2, "0")}</p>
        </div>
        <motion.header className="cinematic-narrative-heading" style={{ y: headingY, opacity: headingOpacity }}>
          <p>{eyebrow}</p>
          <h2>{title}</h2>
        </motion.header>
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
