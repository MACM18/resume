"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";

type ArtworkVariant = "hero" | "opening" | "work" | "projects" | "story" | "skills" | "contact" | "atmosphere";

const artwork = {
  hero: "/images/cinematic-opening-v7.webp",
  opening: "/images/cinematic-opening.webp",
  work: "/images/cinematic-work-v2.webp",
  projects: "/images/cinematic-project-gallery-v1.webp",
  story: "/images/cinematic-story-v2.webp",
  skills: "/images/cinematic-skills.webp",
  contact: "/images/cinematic-contact-v2.webp",
  atmosphere: "/images/cinematic-work-v2.webp",
} satisfies Record<ArtworkVariant, string>;

/** Decorative, scroll-scrubbed depth. Its motion naturally reverses with scroll. */
export function CinematicArtwork({
  variant = "work",
  className = "",
  progress,
}: {
  variant?: ArtworkVariant;
  className?: string;
  progress?: MotionValue<number>;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const timeline = progress ?? scrollYProgress;
  const y = useTransform(timeline, [0, 1], reducedMotion ? ["1.5vw", "-1.5vw"] : ["9vw", "-9vw"]);
  const x = useTransform(timeline, [0, 1], reducedMotion ? ["-1vw", "1vw"] : ["-4vw", "4vw"]);
  const scale = useTransform(timeline, [0, 1], reducedMotion ? [1.02, 1.04] : [1.04, 1.18]);

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      className={`cinematic-artwork ${className}`}
      style={{ x, y, scale }}
    >
      <Image
        src={artwork[variant]}
        alt=""
        fill
        priority={variant === "opening" || variant === "hero" || variant === "projects"}
        sizes="100vw"
        quality={75}
        draggable={false}
        className="cinematic-artwork-image"
      />
    </motion.div>
  );
}
