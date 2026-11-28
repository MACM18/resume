"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { GalleryLightbox } from "@/components/GalleryLightbox";

interface GalleryImage {
  id: string;
  url: string;
  albumName?: string | null;
  createdAt: string;
}

/** A pinned, scroll-scrubbed exhibition. Each image occupies its own full-screen beat. */
export function CinematicGallerySequence({
  albumName,
  images,
}: {
  albumName: string;
  images: GalleryImage[];
}) {
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const trackX = useTransform(scrollYProgress, [0, 1], ["0vw", `-${Math.max(0, images.length - 1) * 100}vw`]);
  const atmosphereScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.18]);
  const atmosphereX = useTransform(scrollYProgress, [0, 1], ["-2vw", "2vw"]);
  const current = useTransform(scrollYProgress, (progress) =>
    String(Math.min(images.length, Math.floor(progress * images.length) + 1)).padStart(2, "0"),
  );

  if (images.length === 0) return null;

  return (
    <section
      ref={ref}
      className={`cinematic-gallery-reel${reducedMotion ? " cinematic-gallery-reel--reduced" : ""}`}
      style={{ height: reducedMotion ? "auto" : `${images.length * 100}svh` }}
      aria-label={`${albumName} photo exhibition`}
    >
      <div className="cinematic-gallery-stage">
        <motion.div className="cinematic-gallery-atmosphere" aria-hidden="true" style={reducedMotion ? undefined : { scale: atmosphereScale, x: atmosphereX }}>
          <Image src="/images/cinematic-gallery-v1.webp" alt="" fill sizes="100vw" quality={70} draggable={false} />
        </motion.div>
        <div className="cinematic-gallery-grade" aria-hidden="true" />
        <svg className="cinematic-gallery-thread" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">
          <path className="cinematic-gallery-thread-base" d="M-30 660 C180 620 210 330 430 410 S710 660 900 440 S1170 250 1470 300" />
          <motion.path className="cinematic-gallery-thread-progress" d="M-30 660 C180 620 210 330 430 410 S710 660 900 440 S1170 250 1470 300" style={{ pathLength: scrollYProgress }} />
        </svg>

        <div className="cinematic-gallery-reel-topline">
          <p><span>02</span> / Visual archive <i>—</i> {albumName}</p>
          <p><motion.span>{current}</motion.span> / {String(images.length).padStart(2, "0")}</p>
        </div>

        <motion.div className="cinematic-gallery-track" style={reducedMotion ? undefined : { x: trackX }}>
          {images.map((image, index) => (
            <GalleryFrame
              key={image.id}
              images={images}
              image={image}
              albumName={albumName}
              index={index}
              count={images.length}
              progress={scrollYProgress}
              reducedMotion={Boolean(reducedMotion)}
            />
          ))}
        </motion.div>

        <div className="cinematic-gallery-reel-progress" aria-hidden="true"><motion.span style={{ scaleX: scrollYProgress }} /></div>
        <p className="cinematic-gallery-reel-hint" aria-hidden="true">Scroll to move through the frames <span>↓</span></p>
      </div>
    </section>
  );
}

function GalleryFrame({
  image,
  images,
  albumName,
  index,
  count,
  progress,
  reducedMotion,
}: {
  image: GalleryImage;
  images: GalleryImage[];
  albumName: string;
  index: number;
  count: number;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  reducedMotion: boolean;
}) {
  const start = index / count;
  const end = (index + 1) / count;
  const span = end - start;
  const scale = useTransform(progress, [Math.max(0, start - 0.08), start + span * 0.12, start + span * 0.88, Math.min(1, end + 0.08)], reducedMotion ? [1, 1, 1, 1] : [0.88, 1, 1, 0.94]);
  const opacity = useTransform(progress, [Math.max(0, start - 0.08), start + span * 0.08, start + span * 0.92, Math.min(1, end + 0.08)], reducedMotion ? [1, 1, 1, 1] : [0.24, 1, 1, 0.34]);
  const date = new Date(image.createdAt);
  const dateLabel = Number.isNaN(date.getTime()) ? "Undated frame" : date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

  return (
    <motion.article className={`cinematic-gallery-frame${index % 2 ? " cinematic-gallery-frame--alternate" : ""}`} style={reducedMotion ? undefined : { scale, opacity }}>
      <div className="cinematic-gallery-frame-photo">
        <GalleryLightbox images={images} initialIndex={index} albumName={albumName} cinematic />
      </div>
      <div className="cinematic-gallery-frame-caption">
        <p><span>{String(index + 1).padStart(2, "0")}</span> / {dateLabel}</p>
        <h2>{albumName}</h2>
        <span className="cinematic-gallery-frame-instruction">Select the frame to open it</span>
      </div>
      <span className="cinematic-gallery-frame-edge" aria-hidden="true">{String(index + 1).padStart(2, "0")} <i>—</i> {String(count).padStart(2, "0")}</span>
    </motion.article>
  );
}
