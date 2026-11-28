"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

/** Turns resume details into a scroll-pinned film chapter between the major scenes. */
export function CinematicResumeInterlude({
  id,
  chapter,
  eyebrow,
  title,
  image,
  duration = 165,
  children,
}: {
  id: string;
  chapter: string;
  eyebrow: string;
  title: string;
  image: string;
  duration?: number;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const imageScale = useTransform(scrollYProgress, [0, 1], reducedMotion ? [1.02, 1.06] : [1.08, 1.24]);
  const imageX = useTransform(scrollYProgress, [0, 1], reducedMotion ? ["0vw", "-1vw"] : ["4vw", "-6vw"]);
  const imageY = useTransform(scrollYProgress, [0, 1], reducedMotion ? ["1vh", "-1vh"] : ["7vh", "-7vh"]);
  const lightX = useTransform(scrollYProgress, [0, 1], reducedMotion ? ["-10vw", "10vw"] : ["-72vw", "72vw"]);
  const lightOpacity = useTransform(scrollYProgress, [0, 0.15, 0.78, 1], reducedMotion ? [0, 0.12, 0.08, 0] : [0, 0.72, 0.25, 0]);
  const titleY = useTransform(scrollYProgress, [0, 0.24, 0.78, 1], reducedMotion ? ["1rem", "0rem", "0rem", "-1rem"] : ["10vh", "0vh", "0vh", "-7vh"]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.2, 0.75, 1], reducedMotion ? [0.65, 1, 1, 0.7] : [0, 1, 1, 0]);
  const contentX = useTransform(scrollYProgress, [0, 0.3, 0.82, 1], reducedMotion ? [".5rem", "0rem", "0rem", "-.5rem"] : ["8vw", "0vw", "0vw", "3vw"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.2, 0.78, 1], reducedMotion ? [0.8, 1, 1, 0.82] : [0.78, 1, 1, 0.82]);

  return (
    <section ref={ref} id={id} data-chapter={id} className="cinematic-resume-interlude" style={{ height: `${reducedMotion ? Math.min(duration, 125) : duration}svh` }} aria-label={title}>
      <div className="cinematic-resume-interlude-stage">
        <motion.div className="cinematic-resume-interlude-art" aria-hidden="true" style={reducedMotion ? undefined : { scale: imageScale, x: imageX, y: imageY }}>
          <Image src={image} alt="" fill sizes="100vw" quality={72} draggable={false} />
        </motion.div>
        <div className="cinematic-resume-interlude-grade" aria-hidden="true" />
        <motion.div className="cinematic-resume-interlude-light" aria-hidden="true" style={{ x: lightX, opacity: lightOpacity }} />
        <motion.svg className="cinematic-resume-interlude-thread" viewBox="0 0 1920 1080" preserveAspectRatio="none" aria-hidden="true">
          <motion.path d="M-80 900 C260 900 250 670 490 670 S710 890 900 750 S1050 390 1250 420 S1480 730 1630 560 S1760 260 2010 160" style={{ pathLength: scrollYProgress }} />
        </motion.svg>
        <div className="cinematic-resume-interlude-topline"><p><span>{chapter}</span> / {eyebrow}</p><span>Resume <i>·</i> The person behind the work</span></div>
        <motion.div className="cinematic-resume-interlude-copy" style={{ y: titleY, opacity: titleOpacity }}>
          <p className="cinematic-overline"><span>{chapter}</span> {eyebrow}</p>
          <h2>{title}</h2>
          <motion.div className="cinematic-resume-interlude-content" style={{ x: contentX, opacity: contentOpacity }}>{children}</motion.div>
        </motion.div>
        <div className="cinematic-resume-interlude-footer"><span>{chapter} <i>—</i> {eyebrow}</span><span>Scroll to continue <b aria-hidden="true">↓</b></span></div>
        <div className="cinematic-resume-interlude-progress" aria-hidden="true"><motion.span style={{ scaleX: scrollYProgress }} /></div>
      </div>
    </section>
  );
}
