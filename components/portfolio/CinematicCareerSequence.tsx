"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { LuMapPin as MapPin } from "react-icons/lu";

export interface CareerBeat {
  role: string;
  company: string;
  dates: string;
  location?: string;
  details: string[];
}

export function CinematicCareerSequence({ beats }: { beats: CareerBeat[] }) {
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.2]);
  const imageX = useTransform(scrollYProgress, [0, 1], ["-2vw", "3vw"]);
  const current = useTransform(scrollYProgress, (progress) =>
    String(Math.min(beats.length, Math.floor(progress * beats.length) + 1)).padStart(2, "0"),
  );

  if (beats.length === 0) {
    return <section className="cinematic-career-empty"><p>No experience has been added yet.</p></section>;
  }

  return (
    <section
      ref={ref}
      className={`cinematic-career${reducedMotion ? " cinematic-career--reduced" : ""}`}
      style={{ height: reducedMotion ? "auto" : `${beats.length * 100}svh` }}
      aria-label="Career experience"
    >
      <div className="cinematic-career-stage">
        <motion.div className="cinematic-career-art" aria-hidden="true" style={reducedMotion ? undefined : { scale: imageScale, x: imageX }}>
          <Image src="/images/cinematic-career-v1.webp" alt="" fill sizes="100vw" quality={74} draggable={false} />
        </motion.div>
        <div className="cinematic-career-grade" aria-hidden="true" />
        <svg className="cinematic-career-thread" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">
          <path className="cinematic-career-thread-base" d="M1260 -40 C1050 130 1370 230 1130 360 S930 570 1100 690 C1220 790 870 850 760 950" />
          <motion.path className="cinematic-career-thread-progress" d="M1260 -40 C1050 130 1370 230 1130 360 S930 570 1100 690 C1220 790 870 850 760 950" style={{ pathLength: scrollYProgress }} />
        </svg>
        <div className="cinematic-career-topline">
          <p><span>02</span> / Experience <i>—</i> The work, over time</p>
          <p><motion.span>{current}</motion.span> / {String(beats.length).padStart(2, "0")}</p>
        </div>
        <div className="cinematic-career-track">
          {beats.map((beat, index) => (
            <CareerScene key={`${beat.company}-${beat.role}-${index}`} beat={beat} index={index} count={beats.length} progress={scrollYProgress} reducedMotion={Boolean(reducedMotion)} />
          ))}
        </div>
        <div className="cinematic-career-progress" aria-hidden="true"><motion.span style={{ scaleX: scrollYProgress }} /></div>
        <p className="cinematic-career-hint" aria-hidden="true">Scroll through the chapters <span>↓</span></p>
      </div>
    </section>
  );
}

function CareerScene({
  beat,
  index,
  count,
  progress,
  reducedMotion,
}: {
  beat: CareerBeat;
  index: number;
  count: number;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  reducedMotion: boolean;
}) {
  const span = 1 / count;
  const center = (index + 0.5) / count;
  const range = [Math.max(0, center - span * 0.75), center - span * 0.3, center + span * 0.3, Math.min(1, center + span * 0.75)];
  const opacity = useTransform(progress, range, [0, 1, 1, 0]);
  const x = useTransform(progress, range, [index % 2 ? "8vw" : "-8vw", "0vw", "0vw", index % 2 ? "-6vw" : "6vw"]);
  const y = useTransform(progress, range, ["7vh", "0vh", "0vh", "-5vh"]);

  return (
    <motion.article className={`cinematic-career-scene${index % 2 ? " cinematic-career-scene--reverse" : ""}`} style={reducedMotion ? undefined : { opacity, x, y }}>
      <div className="cinematic-career-copy">
        <p className="cinematic-career-index">{String(index + 1).padStart(2, "0")} <i>/</i> {beat.dates}</p>
        <h2>{beat.role}</h2>
        <p className="cinematic-career-company">{beat.company}</p>
        {beat.location && <p className="cinematic-career-location"><MapPin size={14} />{beat.location}</p>}
      </div>
      <ol className="cinematic-career-details">
        {beat.details.filter(Boolean).map((detail, detailIndex) => (
          <li key={`${detail}-${detailIndex}`}><span>{String(detailIndex + 1).padStart(2, "0")}</span><p>{detail}</p></li>
        ))}
      </ol>
    </motion.article>
  );
}
