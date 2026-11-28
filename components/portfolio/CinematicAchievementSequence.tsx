"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

type Achievement = {
  title: string;
  description: string;
  metric: string;
  label: string;
};

function AchievementShot({
  achievement,
  index,
  count,
  progress,
  reducedMotion,
}: {
  achievement: Achievement;
  index: number;
  count: number;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  reducedMotion: boolean;
}) {
  const center = count < 2 ? 0 : index / (count - 1);
  const active = useTransform(progress, (value) =>
    Math.max(0, Math.min(1, 1 - Math.abs(value - center) * Math.max(1, count - 1) * 1.65)),
  );
  const opacity = useTransform(active, [0, 0.48, 1], reducedMotion ? [0.14, 0.76, 1] : [0, 0.62, 1]);
  const y = useTransform(active, [0, 1], reducedMotion ? ["1rem", "0rem"] : ["15vh", "0vh"]);
  const scale = useTransform(active, [0, 1], reducedMotion ? [0.99, 1] : [0.82, 1]);
  const rotateX = useTransform(active, [0, 1], reducedMotion ? [0, 0] : [8, 0]);
  const blur = useTransform(active, [0, 1], reducedMotion ? ["2px", "0px"] : ["12px", "0px"]);

  return (
    <motion.article
      className={`cinematic-achievement-shot${index % 2 === 1 ? " cinematic-achievement-shot--reverse" : ""}`}
      style={{ opacity, y, scale, rotateX, filter: blur, transformPerspective: 1400 }}
      aria-label={`${achievement.metric} ${achievement.title}`}
    >
      <span className="cinematic-achievement-shot-index">{String(index + 1).padStart(2, "0")} <i>/</i> {String(count).padStart(2, "0")}</span>
      <p className="cinematic-achievement-shot-metric">{achievement.metric}</p>
      <div className="cinematic-achievement-shot-copy">
        <p>{achievement.label}</p>
        <h2>{achievement.title}</h2>
        <span>{achievement.description}</span>
      </div>
    </motion.article>
  );
}

export function CinematicAchievementSequence({ achievements }: { achievements: Achievement[] }) {
  const items = achievements.slice(0, 3);
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const current = useTransform(scrollYProgress, (value) =>
    String(Math.min(items.length, Math.floor(value * items.length) + 1)).padStart(2, "0"),
  );
  const artworkScale = useTransform(scrollYProgress, [0, 1], reducedMotion ? [1.02, 1.05] : [1.03, 1.2]);
  const artworkX = useTransform(scrollYProgress, [0, 1], reducedMotion ? ["0vw", "-1vw"] : ["2vw", "-4vw"]);
  const artworkY = useTransform(scrollYProgress, [0, 1], reducedMotion ? ["1vh", "-1vh"] : ["5vh", "-6vh"]);

  if (items.length === 0) return null;

  return (
    <section
      id="experience"
      data-chapter="experience"
      ref={ref}
      className="cinematic-achievements"
      style={{ height: `${Math.max(180, items.length * 78)}svh` }}
      aria-label="Selected experience"
    >
      <div className="cinematic-achievements-stage">
        <motion.div className="cinematic-achievements-art" aria-hidden="true" style={{ scale: artworkScale, x: artworkX, y: artworkY }}>
          <Image src="/images/cinematic-practice-v1.webp" alt="" fill sizes="100vw" quality={72} draggable={false} />
        </motion.div>
        <div className="cinematic-achievements-grading" aria-hidden="true" />
        <div className="cinematic-achievements-topline">
          <p><span>03</span> / The practice</p>
          <p><motion.span>{current}</motion.span> / {String(items.length).padStart(2, "0")}</p>
        </div>
        <header className="cinematic-achievements-heading">
          <p className="cinematic-overline">Work that moves things forward</p>
          <h2>Progress, in<br />real terms.</h2>
        </header>
        <div className="cinematic-achievements-shots">
          {items.map((achievement, index) => (
            <AchievementShot
              key={achievement.title}
              achievement={achievement}
              index={index}
              count={items.length}
              progress={scrollYProgress}
              reducedMotion={Boolean(reducedMotion)}
            />
          ))}
        </div>
        <div className="cinematic-achievements-spine" aria-hidden="true">
          <motion.span style={{ scaleY: scrollYProgress }} />
          {items.map((achievement, index) => (
            <span key={achievement.title} style={{ top: `${items.length < 2 ? 50 : (index / (items.length - 1)) * 100}%` }} />
          ))}
        </div>
        <div className="cinematic-achievements-footer">
          <span>03 / 07 <i>—</i> In practice</span>
          <span>Scroll to move through the work <b aria-hidden="true">↓</b></span>
        </div>
        <div className="cinematic-achievements-progress" aria-hidden="true"><motion.span style={{ scaleX: scrollYProgress }} /></div>
      </div>
    </section>
  );
}
