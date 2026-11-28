"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { scrollSceneActivity } from "@/components/portfolio/scrollSceneActivity";

type Expertise = { name: string; skills: string[] };

function SkillWord({
  word,
  index,
  progress,
  reverse,
  reducedMotion,
}: {
  word: string;
  index: number;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  reverse: boolean;
  reducedMotion: boolean;
}) {
  const start = Math.min(0.76, 0.1 + index * 0.045);
  const opacity = useTransform(progress, [0, start, Math.min(0.94, start + 0.18), 1], [0, 0, 0.72, 1]);
  const x = useTransform(progress, [0, start, 1], reducedMotion ? [reverse ? "-0.5rem" : "0.5rem", "0rem", "0rem"] : [reverse ? "-9vw" : "9vw", "0vw", "0vw"]);
  const y = useTransform(progress, [0, start, 1], reducedMotion ? ["0.35rem", "0rem", "0rem"] : ["7vh", "0vh", "0vh"]);
  const scale = useTransform(progress, [0, start, 1], reducedMotion ? [0.96, 1, 1] : [0.58, 1, 1]);
  const rotate = useTransform(progress, [0, start, 1], reducedMotion ? [0, 0, 0] : [reverse ? -18 : 18, 0, 0]);
  const blur = useTransform(progress, [0, start, Math.min(0.96, start + 0.2), 1], reducedMotion ? ["1px", "0px", "0px", "0px"] : ["14px", "8px", "0px", "0px"]);
  const reveal = useTransform(
    progress,
    [0, start, Math.min(0.96, start + 0.2), 1],
    reverse
      ? ["inset(0 0 0 100%)", "inset(0 0 0 30%)", "inset(0 0 0 0)", "inset(0 0 0 0)"]
      : ["inset(0 100% 0 0)", "inset(0 30% 0 0)", "inset(0 0 0 0)", "inset(0 0 0 0)"],
  );

  return <motion.span style={{ opacity, x, y, scale, rotate, filter: blur, clipPath: reveal }}>{word}</motion.span>;
}

function CapabilityScene({
  expertise,
  index,
  count,
  progress,
  reducedMotion,
}: {
  expertise: Expertise;
  index: number;
  count: number;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  reducedMotion: boolean;
}) {
  const active = useTransform(progress, (value) =>
    count === 1 ? Math.max(0, Math.min(1, value)) : scrollSceneActivity(value, index, count),
  );
  const opacity = useTransform(active, [0, 0.45, 1], reducedMotion ? [0.12, 0.72, 1] : [0, 0.7, 1]);
  const y = useTransform(active, [0, 1], reducedMotion ? ["1rem", "0rem"] : ["14vh", "0vh"]);
  const scale = useTransform(active, [0, 1], reducedMotion ? [0.99, 1] : [0.9, 1]);
  const rotateX = useTransform(active, [0, 1], reducedMotion ? [0, 0] : [7, 0]);
  const reverse = index % 2 === 1;
  const pathLength = useTransform(active, [0.08, 0.72, 1], reducedMotion ? [0, 0.8, 1] : [0, 1, 1]);
  const pathOpacity = useTransform(active, [0, 0.2, 0.88, 1], reducedMotion ? [0, 0.24, 0.16, 0] : [0, 0.78, 0.34, 0]);
  const titleReveal = useTransform(
    active,
    [0.05, 0.46, 0.8, 1],
    reverse
      ? ["inset(0 0 0 100%)", "inset(0 0 0 0)", "inset(0 0 0 0)", "inset(0 0 0 0)"]
      : ["inset(0 100% 0 0)", "inset(0 0 0 0)", "inset(0 0 0 0)", "inset(0 0 0 0)"],
  );
  const indexY = useTransform(active, [0, 1], reducedMotion ? [".5rem", "0rem"] : ["8vh", "-2vh"]);
  const indexOpacity = useTransform(active, [0, 0.26, 0.82, 1], [0, 0.12, 0.08, 0]);

  return (
    <motion.article
      className={`cinematic-capability-scene${reverse ? " cinematic-capability-scene--reverse" : ""}`}
      style={{ opacity, y, scale, rotateX, transformPerspective: 1400 }}
      aria-label={expertise.name}
    >
      <motion.span className="cinematic-capability-ghost-index" aria-hidden="true" style={{ opacity: indexOpacity, y: indexY }}>{String(index + 1).padStart(2, "0")}</motion.span>
      <motion.svg className={`cinematic-capability-path${reverse ? " cinematic-capability-path--reverse" : ""}`} viewBox="0 0 1200 680" preserveAspectRatio="none" aria-hidden="true" style={{ opacity: pathOpacity }}>
        <motion.path d={reverse ? "M1200 570 C930 570 1070 120 790 120 S570 560 370 560 S220 260 0 260" : "M0 540 C260 540 120 120 410 120 S630 570 830 570 S1000 230 1200 230"} style={{ pathLength }} />
        <motion.path d={reverse ? "M1200 610 C900 610 1070 170 790 170 S570 600 370 600 S220 300 0 300" : "M0 580 C260 580 120 170 410 170 S630 610 830 610 S1000 270 1200 270"} style={{ pathLength }} />
      </motion.svg>
      <div className="cinematic-capability-title">
        <span>{String(index + 1).padStart(2, "0")} <i>/</i> {String(count).padStart(2, "0")}</span>
        <motion.h3 style={{ clipPath: titleReveal }}>{expertise.name}</motion.h3>
      </div>
      <div className="cinematic-capability-words" aria-label={`${expertise.name} skills`}>
        {expertise.skills.map((skill, skillIndex) => (
          <SkillWord
            key={`${skill}-${skillIndex}`}
            word={skill}
            index={skillIndex}
            progress={active}
            reverse={reverse}
            reducedMotion={reducedMotion}
          />
        ))}
      </div>
    </motion.article>
  );
}

export function CinematicSkillsSequence({ expertise, chapter = "06", chapterCount = "07" }: { expertise: Expertise[]; chapter?: string; chapterCount?: string }) {
  if (expertise.length === 0) return null;
  return <CinematicSkillsReel expertise={expertise} chapter={chapter} chapterCount={chapterCount} />;
}

function CinematicSkillsReel({ expertise, chapter, chapterCount }: { expertise: Expertise[]; chapter: string; chapterCount: string }) {
  const items = expertise;
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const current = useTransform(scrollYProgress, (value) =>
    String(Math.min(items.length, Math.floor(value * items.length) + 1)).padStart(2, "0"),
  );
  const imageScale = useTransform(scrollYProgress, [0, 1], reducedMotion ? [1.02, 1.06] : [1.03, 1.2]);
  const imageX = useTransform(scrollYProgress, [0, 1], reducedMotion ? ["0vw", "-1vw"] : ["6vw", "-8vw"]);
  const imageY = useTransform(scrollYProgress, [0, 1], reducedMotion ? ["1vh", "-1vh"] : ["8vh", "-10vh"]);
  const headingY = useTransform(scrollYProgress, [0, 0.12, 0.34, 1], reducedMotion ? ["0rem", "0rem", "-1rem", "-1rem"] : ["0vh", "-2vh", "-15vh", "-18vh"]);
  const headingOpacity = useTransform(scrollYProgress, [0, 0.12, 0.28, 0.5], reducedMotion ? [1, 1, 0.7, 0.5] : [1, 0.9, 0.24, 0]);
  const beamX = useTransform(scrollYProgress, [0, 1], reducedMotion ? ["-12vw", "12vw"] : ["-80vw", "80vw"]);
  const beamOpacity = useTransform(scrollYProgress, [0, 0.12, 0.76, 1], reducedMotion ? [0, 0.12, 0.12, 0] : [0, 0.7, 0.28, 0]);

  return (
    <section
      id="skills"
      data-chapter="skills"
      ref={ref}
      className="cinematic-capabilities"
      style={{ height: `${Math.max(210, items.length * 88)}svh` }}
      aria-label="Capabilities"
    >
      <div className="cinematic-capabilities-stage">
        <motion.div className="cinematic-capabilities-art" aria-hidden="true" style={{ scale: imageScale, x: imageX, y: imageY }}>
          <Image src="/images/cinematic-skills-v2.webp" alt="" fill sizes="100vw" quality={74} draggable={false} />
        </motion.div>
        <div className="cinematic-capabilities-grade" aria-hidden="true" />
        <motion.div className="cinematic-capabilities-beam" aria-hidden="true" style={{ x: beamX, opacity: beamOpacity }} />
        <div className="cinematic-capabilities-topline">
          <p><span>{chapter}</span> / The craft</p>
          <p><motion.span>{current}</motion.span> / {String(items.length).padStart(2, "0")}</p>
        </div>
        <motion.header className="cinematic-capabilities-heading" style={{ y: headingY, opacity: headingOpacity }}>
          <p>Tools are only the beginning</p>
          <h2>Craft, in<br />motion.</h2>
        </motion.header>
        <div className="cinematic-capabilities-scenes">
          {items.map((expertise, index) => (
            <CapabilityScene
              key={expertise.name}
              expertise={expertise}
              index={index}
              count={items.length}
              progress={scrollYProgress}
              reducedMotion={Boolean(reducedMotion)}
            />
          ))}
        </div>
        <div className="cinematic-capabilities-footer">
          <span>{chapter} / {chapterCount} <i>—</i> The craft</span>
          <span>Scroll to reveal each layer <b aria-hidden="true">↓</b></span>
        </div>
        <div className="cinematic-capabilities-progress" aria-hidden="true"><motion.span style={{ scaleX: scrollYProgress }} /></div>
      </div>
    </section>
  );
}
