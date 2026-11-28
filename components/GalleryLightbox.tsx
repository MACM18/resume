"use client";

import { useState, useCallback, useEffect, useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import { createPortal } from "react-dom";
import { LuChevronLeft as ChevronLeft, LuChevronRight as ChevronRight, LuPause as Pause, LuPlay as Play, LuX as X } from "react-icons/lu";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

interface GalleryImage {
  id: string;
  url: string;
  createdAt: string;
}

interface GalleryLightboxProps {
  images: GalleryImage[];
  initialIndex: number;
  albumName: string;
  cinematic?: boolean;
}

const subscribeToNothing = () => () => {};
const getClientPortalReady = () => true;
const getServerPortalReady = () => false;

export function GalleryLightbox({
  images,
  initialIndex,
  albumName,
  cinematic = false,
}: GalleryLightboxProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [isAutoplay, setIsAutoplay] = useState(false);
  const portalReady = useSyncExternalStore(subscribeToNothing, getClientPortalReady, getServerPortalReady);
  const tileRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: tileRef,
    offset: ["start 96%", "end 18%"],
  });
  const tileY = useTransform(scrollYProgress, [0, 1], reduceMotion ? ["1rem", "0rem"] : ["5rem", "0rem"]);
  const tileOpacity = useTransform(scrollYProgress, [0, 0.3, 1], reduceMotion ? [0.55, 1, 1] : [0.08, 1, 1]);

  const currentImage = images[currentIndex];

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const tile = tileRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
      if (e.key === "ArrowRight") {
        setCurrentIndex((prev) => (prev + 1) % images.length);
      }
      if (e.key === "ArrowLeft") {
        setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>("button:not(:disabled), [href], [tabindex]:not([tabindex='-1'])");
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      tile?.focus();
    };
  }, [isOpen, images.length]);

  // Autoplay timer
  useEffect(() => {
    if (!isAutoplay || !isOpen) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [isAutoplay, isOpen, images.length]);

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  return (
    <>
      <motion.div
        ref={tileRef}
        style={cinematic ? undefined : { y: tileY, opacity: tileOpacity }}
        className={`cinematic-gallery-tile cinematic-gallery-tile--${initialIndex % 5}${cinematic ? " cinematic-gallery-tile--exhibition" : ""} group`}
        onClick={() => setIsOpen(true)}
        role='button'
        tabIndex={0}
        aria-label={`Open ${albumName} photo ${initialIndex + 1}`}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            setIsOpen(true);
          }
        }}
      >
        <Image
          src={currentImage.url}
          alt={albumName}
          fill
          className='object-cover group-hover:scale-110 transition-transform duration-500'
          priority={false}
        />
        {/* Gradient overlay on hover */}
        <div className='absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3'>
          <div className='text-white text-sm'>
            <p className='font-medium'>{albumName}</p>
            <p className='text-white/70 text-xs'>
              {new Date(currentImage.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>

        {/* Click to expand indicator */}
        <div className='absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300'>
          <div className='bg-white/20 backdrop-blur-sm rounded-full p-3'>
            <div className='text-white text-xs font-medium'>
              Click to expand
            </div>
          </div>
        </div>
      </motion.div>
      {portalReady && createPortal(<AnimatePresence mode="wait">
      {isOpen && (
        <motion.div
          className="cinematic-lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.35 }}
        >
          <button className="cinematic-lightbox-backdrop" aria-label="Close image viewer" onClick={() => setIsOpen(false)} />
          <motion.div
            ref={dialogRef}
            className="cinematic-lightbox-frame"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cinematic-lightbox-title"
            initial={reduceMotion ? undefined : { y: 24, scale: 0.985 }}
            animate={reduceMotion ? undefined : { y: 0, scale: 1 }}
            exit={reduceMotion ? undefined : { y: 12, scale: 0.99 }}
            transition={{ duration: reduceMotion ? 0 : 0.45, ease: [0.2, 0.75, 0.2, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            <header className="cinematic-lightbox-header">
              <div>
                <p className="cinematic-lightbox-kicker">Visual archive <span>/</span> {String(currentIndex + 1).padStart(2, "0")} of {String(images.length).padStart(2, "0")}</p>
                <h2 id="cinematic-lightbox-title">{albumName}</h2>
              </div>
              <div className="cinematic-lightbox-tools">
                <button className="cinematic-lightbox-control cinematic-lightbox-autoplay" onClick={() => setIsAutoplay((value) => !value)} aria-label={isAutoplay ? "Pause slideshow" : "Play slideshow"} title={isAutoplay ? "Pause slideshow" : "Play slideshow"}>
                  {isAutoplay ? <Pause size={16} /> : <Play size={16} />}<span>{isAutoplay ? "Pause" : "Play"}</span>
                </button>
                <button ref={closeRef} className="cinematic-lightbox-control cinematic-lightbox-close" onClick={() => setIsOpen(false)} aria-label="Close viewer" title="Close viewer"><X size={20} /></button>
              </div>
            </header>

            <div className="cinematic-lightbox-stage">
              <button className="cinematic-lightbox-arrow cinematic-lightbox-previous" onClick={goToPrev} disabled={images.length <= 1} aria-label="Previous image"><ChevronLeft size={25} /></button>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={currentImage.id}
                  className="cinematic-lightbox-image"
                  initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.975, x: 18 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.99, x: -12 }}
                  transition={{ duration: reduceMotion ? 0 : 0.42, ease: [0.2, 0.75, 0.2, 1] }}
                >
                  <Image src={currentImage.url} alt={`${albumName}, image ${currentIndex + 1}`} fill sizes="(max-width: 767px) 100vw, 90vw" priority className="object-contain" />
                </motion.div>
              </AnimatePresence>
              <button className="cinematic-lightbox-arrow cinematic-lightbox-next" onClick={goToNext} disabled={images.length <= 1} aria-label="Next image"><ChevronRight size={25} /></button>
              <div className="cinematic-lightbox-caption">
                <span>{new Date(currentImage.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</span>
                <span>{String(currentIndex + 1).padStart(2, "0")} <i>/</i> {String(images.length).padStart(2, "0")}</span>
              </div>
            </div>

            {images.length > 1 && (
              <div className="cinematic-lightbox-filmstrip" aria-label="Choose an image">
                {images.map((img, index) => (
                  <button key={img.id} onClick={() => setCurrentIndex(index)} className={index === currentIndex ? "is-active" : ""} aria-label={`Show image ${index + 1}`} aria-current={index === currentIndex ? "true" : undefined}>
                    <Image src={img.url} alt="" fill sizes="88px" className="object-cover" />
                  </button>
                ))}
              </div>
            )}
            <div className="cinematic-lightbox-progress" aria-hidden="true"><motion.span animate={{ scaleX: (currentIndex + 1) / images.length }} transition={{ duration: reduceMotion ? 0 : 0.35 }} /></div>
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>, document.body)}
    </>
  );
}
