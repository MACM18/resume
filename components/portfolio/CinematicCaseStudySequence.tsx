"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, useSyncExternalStore } from "react";
import { scrollSceneActivity } from "@/components/portfolio/scrollSceneActivity";

type CaseScene =
  | { kind: "overview"; eyebrow: string; title: string; body: string }
  | { kind: "features"; eyebrow: string; title: string; features: string[] }
  | { kind: "materials"; eyebrow: string; title: string; technologies: string[] };

function splitFeatures(features: string[]) {
  const groups: string[][] = [];
  for (let index = 0; index < features.length; index += 3) {
    groups.push(features.slice(index, index + 3));
  }
  return groups;
}

function CaseFeatureShot({
  feature,
  index,
  progress,
  reducedMotion,
}: {
  feature: string;
  index: number;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  reducedMotion: boolean;
}) {
  const start = 0.26 + index * 0.12;
  const y = useTransform(progress, [0, start, Math.min(0.92, start + 0.2), 1], reducedMotion ? [".5rem", ".3rem", "0rem", "0rem"] : ["6vh", "3vh", "0vh", "-1vh"]);
  const opacity = useTransform(progress, [0, start, Math.min(0.94, start + 0.18), 1], reducedMotion ? [0.16, 0.5, 1, 1] : [0, 0.2, 1, 0.9]);
  const x = useTransform(progress, [0, start, 1], reducedMotion ? [".4rem", ".2rem", "0rem"] : [index % 2 ? "4vw" : "-4vw", "0vw", "0vw"]);

  return (
    <motion.li style={{ y, opacity, x }}>
      <span>{String(index + 1).padStart(2, "0")}</span>
      <p>{feature}</p>
    </motion.li>
  );
}

function CaseMaterial({
  name,
  index,
  count,
  progress,
  reducedMotion,
}: {
  name: string;
  index: number;
  count: number;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  reducedMotion: boolean;
}) {
  const start = 0.12 + (index / Math.max(1, count - 1)) * 0.56;
  const y = useTransform(progress, [0, start, Math.min(0.95, start + 0.18), 1], reducedMotion ? [".5rem", ".2rem", "0rem", "0rem"] : ["5vh", "2vh", "0vh", "0vh"]);
  const opacity = useTransform(progress, [0, start, Math.min(0.95, start + 0.18), 1], reducedMotion ? [0.2, 0.5, 1, 1] : [0, 0.25, 1, 1]);
  const rotate = useTransform(progress, [0, start, 1], reducedMotion ? [0, 0, 0] : [index % 2 ? -7 : 7, 0, 0]);
  return <motion.span style={{ y, opacity, rotate }}>{name}</motion.span>;
}

function CaseStudyShot({
  scene,
  index,
  count,
  progress,
  reducedMotion,
}: {
  scene: CaseScene;
  index: number;
  count: number;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  reducedMotion: boolean;
}) {
  const active = useTransform(progress, (value) => scrollSceneActivity(value, index, count));
  const opacity = useTransform(active, [0, 0.42, 1], reducedMotion ? [0.16, 0.8, 1] : [0, 0.72, 1]);
  const y = useTransform(active, [0, 1], reducedMotion ? ["1rem", "0rem"] : ["12vh", "0vh"]);
  const scale = useTransform(active, [0, 1], reducedMotion ? [0.99, 1] : [0.86, 1]);
  const rotateY = useTransform(active, [0, 1], reducedMotion ? [0, 0] : [index % 2 ? -4 : 4, 0]);
  const titleReveal = useTransform(active, [0.08, 0.48, 0.82, 1], index % 2
    ? ["inset(0 0 0 100%)", "inset(0 0 0 0)", "inset(0 0 0 0)", "inset(0 0 0 0)"]
    : ["inset(0 100% 0 0)", "inset(0 0 0 0)", "inset(0 0 0 0)", "inset(0 0 0 0)"]);
  const indexOpacity = useTransform(active, [0, 0.3, 0.86, 1], [0, 0.16, 0.14, 0]);
  const indexY = useTransform(active, [0, 1], reducedMotion ? [".5rem", "0rem"] : ["8vh", "-3vh"]);

  return (
    <motion.article
      className={`cinematic-case-shot cinematic-case-shot--${scene.kind}`}
      style={{ opacity, y, scale, rotateY, transformPerspective: 1400 }}
      aria-label={`${scene.eyebrow}: ${scene.title}`}
    >
      <motion.span className="cinematic-case-shot-ghost" aria-hidden="true" style={{ opacity: indexOpacity, y: indexY }}>{String(index + 1).padStart(2, "0")}</motion.span>
      <div className="cinematic-case-shot-copy">
        <p className="cinematic-case-shot-eyebrow"><span>{String(index + 1).padStart(2, "0")}</span> / {scene.eyebrow}</p>
        <motion.h2 style={{ clipPath: titleReveal }}>{scene.title}</motion.h2>
        {scene.kind === "overview" && <p className="cinematic-case-shot-body">{scene.body}</p>}
        {scene.kind === "features" && (
          <ol className="cinematic-case-shot-features">
            {scene.features.map((feature, featureIndex) => <CaseFeatureShot key={`${feature}-${featureIndex}`} feature={feature} index={featureIndex} progress={active} reducedMotion={reducedMotion} />)}
          </ol>
        )}
        {scene.kind === "materials" && (
          <div className="cinematic-case-shot-materials" aria-label="Technologies">
            {scene.technologies.length > 0
              ? scene.technologies.map((technology, technologyIndex) => <CaseMaterial key={`${technology}-${technologyIndex}`} name={technology} index={technologyIndex} count={scene.technologies.length} progress={active} reducedMotion={reducedMotion} />)
              : <p>Project materials are being documented.</p>}
          </div>
        )}
      </div>
      <span className="cinematic-case-shot-corner" aria-hidden="true">{String(index + 1).padStart(2, "0")} <i>—</i> {String(count).padStart(2, "0")}</span>
    </motion.article>
  );
}

/** Scroll-pinned project story: brief, feature beats, then the tools behind them. */
const MOBILE_QUERY = "(max-width: 767px)";
function subscribeToMobile(onChange: () => void) {
  const query = window.matchMedia(MOBILE_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}
function getIsMobile() {
  return window.matchMedia(MOBILE_QUERY).matches;
}

export function CinematicCaseStudySequence(props: {
  image: string | null;
  description: string;
  features: string[];
  technologies: string[];
}) {
  const isMobile = useSyncExternalStore(subscribeToMobile, getIsMobile, () => true);
  if (isMobile) {
    return (
      <section id="overview" className="cinematic-case-mobile-story" aria-label="Project case study">
        <div className="cinematic-case-mobile-inner">
          <p className="cinematic-case-mobile-eyebrow"><span>02</span> / Inside the build</p>
          <h2>The work behind the outcome.</h2>
          <p className="cinematic-case-mobile-description">{props.description}</p>
          {props.features.length > 0 && (
            <div className="cinematic-case-mobile-details">
              <h3>Craft, in the details.</h3>
              <ol>{props.features.map((feature, index) => <li key={`${feature}-${index}`}><span>{String(index + 1).padStart(2, "0")}</span>{feature}</li>)}</ol>
            </div>
          )}
          {props.technologies.length > 0 && (
            <div className="cinematic-case-mobile-materials">
              <h3>Tools chosen for the job.</h3>
              <ul>{props.technologies.map((technology, index) => <li key={`${technology}-${index}`}>{technology}</li>)}</ul>
            </div>
          )}
        </div>
      </section>
    );
  }
  return <CinematicCaseStudyScene {...props} />;
}

function CinematicCaseStudyScene({
  image,
  description,
  features,
  technologies,
}: {
  image: string | null;
  description: string;
  features: string[];
  technologies: string[];
}) {
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const groups = splitFeatures(features);
  const scenes: CaseScene[] = [
    { kind: "overview", eyebrow: "The thinking", title: "The work behind the outcome.", body: description },
    ...groups.map((group, index) => ({
      kind: "features" as const,
      eyebrow: groups.length > 1 ? `Details / ${String(index + 1).padStart(2, "0")}` : "The details",
      title: groups.length > 1 ? "Made to work in the real world." : "Craft, in the details.",
      features: group,
    })),
    { kind: "materials", eyebrow: "The materials", title: "Tools chosen for the job.", technologies },
  ];
  const imageScale = useTransform(scrollYProgress, [0, 1], reducedMotion ? [1.03, 1.06] : [1.05, 1.24]);
  const imageX = useTransform(scrollYProgress, [0, 1], reducedMotion ? ["0vw", "-1vw"] : ["4vw", "-7vw"]);
  const imageY = useTransform(scrollYProgress, [0, 1], reducedMotion ? ["1vh", "-1vh"] : ["7vh", "-8vh"]);
  const lightX = useTransform(scrollYProgress, [0, 1], reducedMotion ? ["-10vw", "10vw"] : ["-72vw", "72vw"]);
  const lightOpacity = useTransform(scrollYProgress, [0, 0.12, 0.82, 1], reducedMotion ? [0, 0.1, 0.1, 0] : [0, 0.65, 0.24, 0]);
  const current = useTransform(scrollYProgress, (value) => String(Math.min(scenes.length, Math.floor(value * scenes.length) + 1)).padStart(2, "0"));

  return (
    <section
      ref={ref}
      id="overview"
      className={`cinematic-case-sequence${image ? "" : " cinematic-case-sequence--no-image"}`}
      style={{ height: `${Math.max(190, scenes.length * 92)}svh` }}
      aria-label="Project case study"
    >
      <div className="cinematic-case-sequence-stage">
        {image && <motion.div className="cinematic-case-sequence-art" aria-hidden="true" style={{ scale: imageScale, x: imageX, y: imageY }}><Image src={image} alt="" fill sizes="100vw" quality={72} draggable={false} /></motion.div>}
        {!image && <div className="cinematic-case-sequence-geometry" aria-hidden="true"><svg viewBox="0 0 1200 700" preserveAspectRatio="none"><path d="M0 530C250 530 160 150 430 150S620 560 840 560 1020 260 1200 260" /><path d="M0 570C250 570 160 190 430 190S620 600 840 600 1020 300 1200 300" /></svg></div>}
        <div className="cinematic-case-sequence-grade" aria-hidden="true" />
        <motion.div className="cinematic-case-sequence-light" aria-hidden="true" style={{ x: lightX, opacity: lightOpacity }} />
        <div className="cinematic-case-sequence-topline"><p><span>02</span> / Inside the build</p><p><motion.span>{current}</motion.span> / {String(scenes.length).padStart(2, "0")}</p></div>
        <div className="cinematic-case-sequence-shots">
          {scenes.map((scene, index) => <CaseStudyShot key={`${scene.kind}-${index}`} scene={scene} index={index} count={scenes.length} progress={scrollYProgress} reducedMotion={Boolean(reducedMotion)} />)}
        </div>
        <div className="cinematic-case-sequence-footer"><span>Scroll through the build <b aria-hidden="true">↓</b></span></div>
        <div className="cinematic-case-sequence-progress" aria-hidden="true"><motion.span style={{ scaleX: scrollYProgress }} /></div>
      </div>
    </section>
  );
}
