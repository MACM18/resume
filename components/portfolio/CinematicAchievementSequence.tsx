"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { scrollSceneActivity } from "@/components/portfolio/scrollSceneActivity";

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
  const active = useTransform(progress, (value) =>
    count === 1 ? Math.max(0, Math.min(1, value)) : scrollSceneActivity(value, index, count),
  );
  const metricParts = /^(-?\d+(?:\.\d+)?)(.*)$/.exec(achievement.metric.trim());
  const metricTarget = metricParts ? Number(metricParts[1]) : null;
  const metricSuffix = metricParts?.[2] ?? "";
  const metricDigits = metricParts?.[1].split(".")[1]?.length ?? 0;
  const countProgress = useTransform(progress, (value) =>
    Math.max(0, Math.min(1, value * count - index)),
  );
  const animatedMetric = useTransform(countProgress, (value) => {
    if (metricTarget === null || !Number.isFinite(metricTarget)) return achievement.metric;
    return `${(metricTarget * value).toFixed(metricDigits)}${metricSuffix}`;
  });
  const opacity = useTransform(active, [0, 0.48, 1], reducedMotion ? [0.14, 0.76, 1] : [0, 0.62, 1]);
  const y = useTransform(active, [0, 1], reducedMotion ? ["1rem", "0rem"] : ["15vh", "0vh"]);
  const scale = useTransform(active, [0, 1], reducedMotion ? [0.99, 1] : [0.82, 1]);
  const rotateY = useTransform(active, [0, 1], reducedMotion ? [0, 0] : [index % 2 ? -5 : 5, 0]);
  const metricY = useTransform(active, [0, 0.5, 1], reducedMotion ? ["0.6rem", "0rem", "0rem"] : ["8vh", "0vh", "0vh"]);
  const metricOpacity = useTransform(active, [0, 0.35, 0.72, 1], reducedMotion ? [0.2, 0.8, 1, 1] : [0, 0.55, 1, 1]);
  const copyY = useTransform(active, [0, 0.66, 1], reducedMotion ? ["0.5rem", "0rem", "0rem"] : ["5vh", "1vh", "0vh"]);
  const copyOpacity = useTransform(active, [0, 0.58, 0.86, 1], reducedMotion ? [0.18, 0.55, 0.9, 1] : [0, 0, 0.88, 1]);
  const titleReveal = useTransform(active, [0.5, 0.88, 1], ["inset(0 100% 0 0)", "inset(0 0 0 0)", "inset(0 0 0 0)"]);

  return (
    <motion.article
      className="cinematic-achievement-shot"
      style={{ opacity, y, scale, rotateY, transformPerspective: 1400 }}
      aria-label={`${achievement.metric} ${achievement.title}`}
    >
      <span className="cinematic-achievement-shot-index">{String(index + 1).padStart(2, "0")} <i>/</i> {String(count).padStart(2, "0")}</span>
      <motion.p className="cinematic-achievement-shot-metric" style={{ opacity: metricOpacity, y: metricY }} aria-label={achievement.metric}>{animatedMetric}</motion.p>
      <motion.div className="cinematic-achievement-shot-copy" style={{ opacity: copyOpacity, y: copyY }}>
        <p>{achievement.label}</p>
        <motion.div className="cinematic-achievement-title-reveal" style={{ clipPath: titleReveal }}><h2>{achievement.title}</h2></motion.div>
        <span>{achievement.description}</span>
      </motion.div>
    </motion.article>
  );
}

export function CinematicAchievementSequence({ achievements }: { achievements: Achievement[] }) {
  const items = achievements.slice(0, 3);
  if (items.length === 0) return null;
  return <AchievementSequenceScene items={items} />;
}

function AchievementSequenceScene({ items }: { items: Achievement[] }) {
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const current = useTransform(scrollYProgress, (value) =>
    String(Math.min(items.length, Math.floor(value * items.length) + 1)).padStart(2, "0"),
  );
  const artworkScale = useTransform(scrollYProgress, [0, 1], reducedMotion ? [1.02, 1.05] : [1.03, 1.2]);
  const artworkX = useTransform(scrollYProgress, [0, 1], reducedMotion ? ["0vw", "-1vw"] : ["2vw", "-4vw"]);
  const artworkY = useTransform(scrollYProgress, [0, 1], reducedMotion ? ["1vh", "-1vh"] : ["5vh", "-6vh"]);
  const traceLength = useTransform(scrollYProgress, [0.04, 0.94], [0, 1]);
  const traceOpacity = useTransform(scrollYProgress, [0, 0.12, 0.84, 1], [0, 0.78, 0.62, 0]);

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
          <Image src="/images/cinematic-practice-v2.webp" alt="" fill sizes="100vw" quality={72} draggable={false} />
        </motion.div>
        <div className="cinematic-achievements-grading" aria-hidden="true" />
        <motion.svg className="cinematic-achievements-trace" viewBox="0 0 1920 1080" preserveAspectRatio="none" aria-hidden="true" style={{ opacity: traceOpacity }}>
          <motion.path className="cinematic-achievements-trace-glow" d="M-60 1010 C220 1000 310 820 495 824 S710 928 850 760 S975 530 1135 540 S1332 752 1470 598 S1660 276 1980 156" style={{ pathLength: traceLength }} />
          <motion.path className="cinematic-achievements-trace-line" d="M-60 1010 C220 1000 310 820 495 824 S710 928 850 760 S975 530 1135 540 S1332 752 1470 598 S1660 276 1980 156" style={{ pathLength: traceLength }} />
        </motion.svg>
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
        <div className="cinematic-achievements-footer">
          <span>03 / 07 <i>—</i> In practice</span>
          <span>Scroll to move through the work <b aria-hidden="true">↓</b></span>
        </div>
        <div className="cinematic-achievements-progress" aria-hidden="true"><motion.span style={{ scaleX: scrollYProgress }} /></div>
      </div>
    </section>
  );
}
