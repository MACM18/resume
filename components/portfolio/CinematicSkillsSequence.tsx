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
  const start = Math.min(0.72, 0.08 + index * 0.035);
  const opacity = useTransform(progress, [0, start, Math.min(0.94, start + 0.18), 1], [0, 0, 0.72, 1]);
  const x = useTransform(progress, [0, start, 1], reducedMotion ? [reverse ? "-0.5rem" : "0.5rem", "0rem", "0rem"] : [reverse ? "-5vw" : "5vw", "0vw", "0vw"]);
  const y = useTransform(progress, [0, start, 1], reducedMotion ? ["0.35rem", "0rem", "0rem"] : ["4vh", "0vh", "0vh"]);
  const scale = useTransform(progress, [0, start, 1], reducedMotion ? [0.96, 1, 1] : [0.72, 1, 1]);
  const rotate = useTransform(progress, [0, start, 1], reducedMotion ? [0, 0, 0] : [reverse ? -9 : 9, 0, 0]);
  const blur = useTransform(progress, [0, start, Math.min(0.96, start + 0.2), 1], reducedMotion ? ["1px", "0px", "0px", "0px"] : ["10px", "7px", "0px", "0px"]);

  return <motion.span style={{ opacity, x, y, scale, rotate, filter: blur }}>{word}</motion.span>;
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

  return (
    <motion.article
      className={`cinematic-capability-scene${reverse ? " cinematic-capability-scene--reverse" : ""}`}
      style={{ opacity, y, scale, rotateX, transformPerspective: 1400 }}
      aria-label={expertise.name}
    >
      <div className="cinematic-capability-title">
        <span>{String(index + 1).padStart(2, "0")} <i>/</i> {String(count).padStart(2, "0")}</span>
        <h3>{expertise.name}</h3>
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

export function CinematicSkillsSequence({ expertise }: { expertise: Expertise[] }) {
  const items = expertise;
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const current = useTransform(scrollYProgress, (value) =>
    String(Math.min(items.length, Math.floor(value * items.length) + 1)).padStart(2, "0"),
  );
  const imageScale = useTransform(scrollYProgress, [0, 1], reducedMotion ? [1.02, 1.06] : [1.03, 1.2]);
  const imageX = useTransform(scrollYProgress, [0, 1], reducedMotion ? ["0vw", "-1vw"] : ["2vw", "-4vw"]);
  const imageY = useTransform(scrollYProgress, [0, 1], reducedMotion ? ["1vh", "-1vh"] : ["5vh", "-7vh"]);

  if (items.length === 0) return null;

  return (
    <section
      id="skills"
      data-chapter="skills"
      ref={ref}
      className="cinematic-capabilities"
      style={{ height: `${Math.max(180, items.length * 76)}svh` }}
      aria-label="Capabilities"
    >
      <div className="cinematic-capabilities-stage">
        <motion.div className="cinematic-capabilities-art" aria-hidden="true" style={{ scale: imageScale, x: imageX, y: imageY }}>
          <Image src="/images/cinematic-skills.webp" alt="" fill sizes="100vw" quality={72} draggable={false} />
        </motion.div>
        <div className="cinematic-capabilities-grade" aria-hidden="true" />
        <div className="cinematic-capabilities-topline">
          <p><span>06</span> / The craft</p>
          <p><motion.span>{current}</motion.span> / {String(items.length).padStart(2, "0")}</p>
        </div>
        <header className="cinematic-capabilities-heading">
          <p>Tools are only the beginning</p>
          <h2>Craft, in<br />motion.</h2>
        </header>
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
          <span>06 / 07 <i>—</i> The craft</span>
          <span>Scroll to reveal each layer <b aria-hidden="true">↓</b></span>
        </div>
        <div className="cinematic-capabilities-progress" aria-hidden="true"><motion.span style={{ scaleX: scrollYProgress }} /></div>
      </div>
    </section>
  );
}
