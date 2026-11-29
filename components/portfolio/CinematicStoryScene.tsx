"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { LuArrowUpRight as ArrowUpRight } from "react-icons/lu";
import { useRef } from "react";

export function CinematicStoryScene({ title, description }: { title: string; description: string }) {
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const imageScale = useTransform(scrollYProgress, [0, 1], reducedMotion ? [1.02, 1.07] : [1.12, 1.3]);
  const imageX = useTransform(scrollYProgress, [0, 1], reducedMotion ? ["0vw", "-1vw"] : ["5vw", "-5vw"]);
  const imageY = useTransform(scrollYProgress, [0, 1], reducedMotion ? ["0vh", "-1vh"] : ["7vh", "-8vh"]);
  const imageReveal = useTransform(
    scrollYProgress,
    reducedMotion ? [0, 0.2, 1] : [0, 0.38, 0.78, 1],
    reducedMotion
      ? ["inset(0 12% 0 0)", "inset(0 0 0 0)", "inset(0 0 0 0)"]
      : ["inset(0 0 0 100%)", "inset(0 0 0 0)", "inset(0 0 0 0)", "inset(0 0 0 0)"],
  );
  const sweepX = useTransform(scrollYProgress, [0, 1], reducedMotion ? ["-15vw", "15vw"] : ["-72vw", "72vw"]);
  const sweepOpacity = useTransform(scrollYProgress, [0, 0.2, 0.72, 1], reducedMotion ? [0, 0.12, 0.08, 0] : [0, 0.9, 0.25, 0]);
  const headlineX = useTransform(scrollYProgress, [0, 0.26, 0.74, 1], reducedMotion ? ["1rem", "0rem", "0rem", "-1rem"] : ["-10vw", "0vw", "0vw", "-7vw"]);
  const headlineY = useTransform(scrollYProgress, [0, 0.26, 0.74, 1], reducedMotion ? ["1rem", "0rem", "0rem", "-1rem"] : ["12vh", "0vh", "0vh", "-10vh"]);
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.24, 0.72, 1], reducedMotion ? [0.62, 1, 1, 0.65] : [0, 1, 1, 0]);
  const headlineScale = useTransform(scrollYProgress, [0, 0.26, 0.74, 1], reducedMotion ? [0.99, 1, 1, 0.99] : [0.84, 1, 1, 0.9]);
  const firstTitleReveal = useTransform(
    scrollYProgress,
    reducedMotion ? [0, 0.24, 0.74, 1] : [0.08, 0.34, 0.76, 1],
    reducedMotion
      ? ["inset(0 14% 0 0)", "inset(0 0 0 0)", "inset(0 0 0 0)", "inset(0 0 0 0)"]
      : ["inset(0 100% 0 0)", "inset(0 0 0 0)", "inset(0 0 0 0)", "inset(0 0 0 0)"],
  );
  const secondTitleReveal = useTransform(
    scrollYProgress,
    reducedMotion ? [0, 0.32, 0.74, 1] : [0.2, 0.48, 0.76, 1],
    reducedMotion
      ? ["inset(0 14% 0 0)", "inset(0 0 0 0)", "inset(0 0 0 0)", "inset(0 0 0 0)"]
      : ["inset(0 100% 0 0)", "inset(0 0 0 0)", "inset(0 0 0 0)", "inset(0 0 0 0)"],
  );
  const copyX = useTransform(scrollYProgress, [0, 0.34, 0.8, 1], reducedMotion ? ["1rem", "0rem", "0rem", "-1rem"] : ["9vw", "0vw", "0vw", "4vw"]);
  const copyY = useTransform(scrollYProgress, [0, 0.34, 0.8, 1], reducedMotion ? ["1rem", "0rem", "0rem", "-1rem"] : ["9vh", "0vh", "0vh", "-5vh"]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.32, 0.78, 1], reducedMotion ? [0.35, 1, 1, 0.6] : [0, 1, 1, 0.05]);
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const roadTrace = useTransform(scrollYProgress, [0.04, 0.82], [0, 1]);
  const roadTraceOpacity = useTransform(scrollYProgress, [0, 0.15, 0.82, 1], [0, 0.85, 0.62, 0]);

  return (
    <section
      ref={ref}
      id="story"
      data-chapter="story"
      className="cinematic-story-scene"
      style={{ height: reducedMotion ? "150svh" : "220svh" }}
      aria-label="The person behind the work"
    >
      <div className="cinematic-story-stage">
        <motion.div className="cinematic-story-art" aria-hidden="true" style={{ scale: imageScale, x: imageX, y: imageY, clipPath: imageReveal }}>
          <Image src="/images/cinematic-story-v4.webp" alt="" fill sizes="100vw" quality={74} draggable={false} />
        </motion.div>
        <div className="cinematic-story-grade" aria-hidden="true" />
        <motion.div className="cinematic-story-sweep" aria-hidden="true" style={{ x: sweepX, opacity: sweepOpacity }} />
        <motion.svg className="cinematic-story-road-trace" viewBox="0 0 1920 1080" preserveAspectRatio="none" aria-hidden="true" style={{ opacity: roadTraceOpacity }}>
          <motion.path className="cinematic-story-road-glow" d="M1970 1120 C1710 1010 1775 890 1585 820 S1390 710 1480 625 S1705 570 1660 450 S1515 375 1580 250 S1735 184 1810 75" style={{ pathLength: roadTrace }} />
          <motion.path className="cinematic-story-road-line" d="M1970 1120 C1710 1010 1775 890 1585 820 S1390 710 1480 625 S1705 570 1660 450 S1515 375 1580 250 S1735 184 1810 75" style={{ pathLength: roadTrace }} />
        </motion.svg>
        <div className="cinematic-story-topline">
          <p><span>05</span> / The person behind the work</p>
          <span>Colombo <i>·</i> Worldwide</span>
        </div>
        <motion.h2 className="cinematic-story-title" style={{ x: headlineX, y: headlineY, opacity: headlineOpacity, scale: headlineScale }}>
          <motion.span style={{ clipPath: firstTitleReveal }}>{title}</motion.span>
          <motion.span style={{ clipPath: secondTitleReveal }}>through useful work.</motion.span>
        </motion.h2>
        <motion.div className="cinematic-story-copy" style={{ x: copyX, y: copyY, opacity: copyOpacity }}>
          <span>How I got here</span>
          <p>{description || "I care about the details that make a digital experience feel simple, confident, and genuinely useful."}</p>
          <Link href="/#contact">Start a conversation <ArrowUpRight size={18} /></Link>
        </motion.div>
        <div className="cinematic-story-footer">
          <span>05 / 07 <i>—</i> Story</span>
          <span>Keep scrolling <b aria-hidden="true">↓</b></span>
        </div>
        <div className="cinematic-story-progress" aria-hidden="true"><motion.span style={{ scaleX: lineScale }} /></div>
      </div>
    </section>
  );
}
