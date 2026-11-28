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
  chapterNumber,
  images,
}: {
  albumName: string;
  chapterNumber: string;
  images: GalleryImage[];
}) {
  if (images.length === 0) return null;
  return <CinematicGalleryReel albumName={albumName} chapterNumber={chapterNumber} images={images} />;
}

function CinematicGalleryReel({
  albumName,
  chapterNumber,
  images,
}: {
  albumName: string;
  chapterNumber: string;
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
        <div className="cinematic-gallery-reel-topline">
          <p><span>{chapterNumber}</span> / Visual archive <i>—</i> {albumName}</p>
          <p><motion.span>{current}</motion.span> / {String(images.length).padStart(2, "0")}</p>
        </div>

        <motion.div className="cinematic-gallery-track" style={reducedMotion ? undefined : { x: trackX }}>
          {images.map((image, index) => (
            <GalleryFrame
              key={image.id}
              images={images}
              image={image}
              albumName={albumName}
              chapterNumber={chapterNumber}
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
  chapterNumber,
  index,
  count,
  progress,
  reducedMotion,
}: {
  image: GalleryImage;
  images: GalleryImage[];
  albumName: string;
  chapterNumber: string;
  index: number;
  count: number;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  reducedMotion: boolean;
}) {
  const start = index / count;
  const end = (index + 1) / count;
  const span = end - start;
  const localProgress = useTransform(progress, (value) => Math.max(0, Math.min(1, (value - start) / span)));
  const reverse = index % 2 === 1;
  const scale = useTransform(localProgress, [0, 0.16, 0.84, 1], reducedMotion ? [1, 1, 1, 1] : [0.82, 1, 1, 0.94]);
  const opacity = useTransform(localProgress, [0, 0.12, 0.88, 1], reducedMotion ? [1, 1, 1, 1] : [0.3, 1, 1, 0.3]);
  const photoScale = useTransform(localProgress, [0, 1], reducedMotion ? [1.03, 1] : [1.24, 1.02]);
  const photoX = useTransform(localProgress, [0, 1], reducedMotion ? ["0vw", "0vw"] : [reverse ? "-6vw" : "6vw", reverse ? "3vw" : "-3vw"]);
  const photoY = useTransform(localProgress, [0, 1], reducedMotion ? ["0vh", "0vh"] : ["5vh", "-4vh"]);
  const photoReveal = useTransform(
    localProgress,
    [0, 0.55, 1],
    reducedMotion
      ? reverse ? ["inset(0 0 0 15%)", "inset(0 0 0 0)", "inset(0 0 0 0)"] : ["inset(0 15% 0 0)", "inset(0 0 0 0)", "inset(0 0 0 0)"]
      : reverse ? ["inset(0 0 0 82%)", "inset(0 0 0 0)", "inset(0 0 0 0)"] : ["inset(0 82% 0 0)", "inset(0 0 0 0)", "inset(0 0 0 0)"],
  );
  const imageOpacity = useTransform(localProgress, [0, 0.35, 1], reducedMotion ? [0.8, 1, 1] : [0.52, 1, 1]);
  const beamX = useTransform(localProgress, [0, 1], reverse ? ["72vw", "-72vw"] : ["-72vw", "72vw"]);
  const beamOpacity = useTransform(localProgress, [0, 0.22, 0.76, 1], reducedMotion ? [0, 0.05, 0.05, 0] : [0, 0.75, 0.2, 0]);
  const date = new Date(image.createdAt);
  const dateLabel = Number.isNaN(date.getTime()) ? "Undated frame" : date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

  return (
    <motion.article className={`cinematic-gallery-frame${reverse ? " cinematic-gallery-frame--alternate" : ""}`} style={reducedMotion ? undefined : { scale, opacity }}>
      <div className="cinematic-gallery-frame-photo">
        <motion.div className="cinematic-gallery-photo-motion" style={reducedMotion ? undefined : { scale: photoScale, x: photoX, y: photoY, clipPath: photoReveal, opacity: imageOpacity }}>
          <GalleryLightbox images={images} initialIndex={index} albumName={albumName} cinematic />
        </motion.div>
      </div>
      <motion.div className={`cinematic-gallery-light-cut${reverse ? " cinematic-gallery-light-cut--reverse" : ""}`} aria-hidden="true" style={{ x: beamX, opacity: beamOpacity }} />
      <div className="cinematic-gallery-frame-caption">
        <p><span>{String(index + 1).padStart(2, "0")}</span> / {dateLabel}</p>
        <h2>{albumName}</h2>
        <span className="cinematic-gallery-frame-instruction">Select the frame to open it</span>
      </div>
      <span className="cinematic-gallery-frame-edge" aria-hidden="true">{chapterNumber} <i>·</i> {String(index + 1).padStart(2, "0")} <i>—</i> {String(count).padStart(2, "0")}</span>
    </motion.article>
  );
}
