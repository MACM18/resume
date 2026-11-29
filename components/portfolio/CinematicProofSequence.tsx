"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import type { WorkExperience } from "@/types/portfolio";
import { scrollSceneActivity } from "@/components/portfolio/scrollSceneActivity";

type ProofItem = {
  metric: string;
  title: string;
  subtitle: string;
  description?: string;
};

function ProofBeat({
  item,
  index,
  count,
  progress,
  reducedMotion,
}: {
  item: ProofItem;
  index: number;
  count: number;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  reducedMotion: boolean;
}) {
  const active = useTransform(progress, (value) => scrollSceneActivity(value, index, count));
  const opacity = useTransform(active, [0, 1], [0, 1]);
  const y = useTransform(active, [0, 1], reducedMotion ? ["1rem", "0rem"] : ["14vh", "0vh"]);
  const scale = useTransform(active, [0, 1], reducedMotion ? [0.98, 1] : [0.84, 1]);
  const rotateX = useTransform(active, [0, 1], reducedMotion ? [0, 0] : [8, 0]);
  const x = useTransform(active, [0, 1], reducedMotion ? ["0.5rem", "0rem"] : [index % 2 === 0 ? "-12vw" : "12vw", "0vw"]);
  const drift = useTransform(progress, [index / count, (index + 1) / count], reducedMotion ? ["0vh", "0vh"] : ["1.5vh", "-1.5vh"]);

  return (
    <motion.article
      className="cinematic-proof-beat"
      style={{ opacity, y, x, scale, rotateX, translateY: drift, transformPerspective: 1200 }}
      aria-label={`${item.metric} ${item.title}`}
    >
      <span className="cinematic-proof-beat-index">{String(index + 1).padStart(2, "0")} <i>/</i> {String(count).padStart(2, "0")}</span>
      <p className="cinematic-proof-beat-metric">{item.metric}</p>
      <div className="cinematic-proof-beat-copy">
        <h2>{item.title}</h2>
        <p>{item.subtitle}</p>
        {item.description && <p className="cinematic-proof-beat-description">{item.description}</p>}
      </div>
    </motion.article>
  );
}

export function CinematicProofSequence({
  highlights,
  experienceDescription,
  currentWork,
  projectCount,
  capabilityCount,
}: {
  highlights: ProofItem[];
  experienceDescription?: string;
  currentWork: WorkExperience | null;
  projectCount: number;
  capabilityCount: number;
}) {
  const fallback: ProofItem[] = [
    { metric: projectCount > 0 ? `${projectCount}+` : "—", title: "Published projects", subtitle: "Selected work" },
    { metric: capabilityCount > 0 ? `${capabilityCount}+` : "—", title: "Capability areas", subtitle: "Technical breadth" },
  ];
  const items = highlights.length > 0 ? highlights : fallback;
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 150, damping: 32, mass: 0.24 });
  const current = useTransform(scrollYProgress, (value) =>
    String(Math.min(items.length, Math.floor(value * items.length) + 1)).padStart(2, "0"),
  );
  const artworkScale = useTransform(scrollYProgress, [0, 1], reducedMotion ? [1.02, 1.06] : [1.02, 1.24]);
  const artworkX = useTransform(scrollYProgress, [0, 1], reducedMotion ? ["0vw", "-1vw"] : ["2vw", "-5vw"]);
  const artworkY = useTransform(scrollYProgress, [0, 1], reducedMotion ? ["1vh", "-1vh"] : ["5vh", "-7vh"]);
  const beamX = useTransform(scrollYProgress, [0, 1], reducedMotion ? ["-10vw", "10vw"] : ["-78vw", "105vw"]);
  const beamOpacity = useTransform(scrollYProgress, [0, 0.12, 0.82, 1], reducedMotion ? [0, 0.08, 0.08, 0] : [0, 0.56, 0.28, 0]);
  const traverse = useTransform(scrollYProgress, [0.04, 0.92], [0, 1]);
  const traverseOpacity = useTransform(scrollYProgress, [0, 0.12, 0.82, 1], [0, 0.82, 0.64, 0]);

  return (
    <section
      id="proof"
      data-chapter="proof"
      ref={ref}
      className="cinematic-proof-sequence scroll-mt-0"
      style={{ height: `${Math.max(160, items.length * 66)}svh` }}
      aria-label="Experience highlights"
    >
      <div className="cinematic-proof-stage">
        <motion.div className="cinematic-proof-art" aria-hidden="true" style={{ scale: artworkScale, x: artworkX, y: artworkY }}>
          <Image src="/images/cinematic-proof-v3.webp" alt="" fill sizes="100vw" quality={72} draggable={false} />
        </motion.div>
        <motion.div className="cinematic-proof-beam" aria-hidden="true" style={{ x: beamX, opacity: beamOpacity }} />
        <motion.svg className="cinematic-proof-traverse" viewBox="0 0 1920 1080" preserveAspectRatio="none" aria-hidden="true" style={{ opacity: traverseOpacity }}>
          <motion.path className="cinematic-proof-traverse-glow" d="M-80 780 C180 780 190 590 405 590 S650 830 820 720 S1010 390 1190 430 S1390 740 1530 620 S1720 310 2000 325" style={{ pathLength: traverse }} />
          <motion.path className="cinematic-proof-traverse-line" d="M-80 780 C180 780 190 590 405 590 S650 830 820 720 S1010 390 1190 430 S1390 740 1530 620 S1720 310 2000 325" style={{ pathLength: traverse }} />
        </motion.svg>
        <div className="cinematic-proof-topline">
          <p><span>02</span> / Evidence in practice</p>
          <p><motion.span>{current}</motion.span> / {String(items.length).padStart(2, "0")}</p>
        </div>
        <div className="cinematic-proof-focus">
          <p className="cinematic-overline">The work, in perspective</p>
          <p>{currentWork?.position || "Building what matters next"}</p>
          {currentWork?.company && <span>{currentWork.company}</span>}
          {experienceDescription?.trim() && <p className="cinematic-proof-focus-description">{experienceDescription}</p>}
        </div>
        <div className="cinematic-proof-beats">
          {items.map((item, index) => (
            <ProofBeat
              key={`${item.title}-${index}`}
              item={item}
              index={index}
              count={items.length}
              progress={smoothProgress}
              reducedMotion={Boolean(reducedMotion)}
            />
          ))}
        </div>
        <div className="cinematic-proof-footer">
          <span>02 / 07 <i>—</i> Perspective</span>
          <span className="cinematic-proof-scroll-cue">Scroll to continue <b aria-hidden="true">↓</b></span>
        </div>
        <div className="cinematic-proof-progress" aria-hidden="true"><motion.span style={{ scaleX: scrollYProgress }} /></div>
      </div>
    </section>
  );
}
