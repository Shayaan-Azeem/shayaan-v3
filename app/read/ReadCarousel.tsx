"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import useReducedMotion from "../components/useReducedMotion";
import styles from "./read.module.css";

export type CarouselSlide =
  | {
      type: "image";
      src: string;
      alt: string;
      width: number;
      height: number;
    }
  | {
      type: "video";
      src: string;
      poster: string;
      alt: string;
      width: number;
      height: number;
    };

export const HERO_SLIDES: CarouselSlide[] = [
  {
    type: "video",
    src: "/read/read-motion.mp4",
    poster: "/read/read-motion-poster.webp",
    alt: "Read iPhone walkthrough from tilted library to reader, selection menu, highlights sheet, Focus mode, and dark mode",
    width: 1600,
    height: 1000,
  },
  {
    type: "image",
    src: "/read/iso-reader.webp",
    alt: "Read iPhone reader view with highlights on a tilted phone",
    width: 1600,
    height: 1000,
  },
  {
    type: "image",
    src: "/read/phones-dark.webp",
    alt: "Read iOS library, reader, and highlights sheet on a dark background",
    width: 1600,
    height: 1000,
  },
  {
    type: "image",
    src: "/read/phones-features.webp",
    alt: "Read text selection menu, Focus mode, and dark mode on iPhone",
    width: 1600,
    height: 1000,
  },
  {
    type: "image",
    src: "/read/desktop-light.webp",
    alt: "Read desktop web app in light mode",
    width: 1600,
    height: 1000,
  },
  {
    type: "image",
    src: "/read/desktop-dark.webp",
    alt: "Read desktop web app in dark mode",
    width: 1600,
    height: 1000,
  },
];

function ChevronLeftIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

export default function ReadCarousel({ slides = HERO_SLIDES }: { slides?: CarouselSlide[] }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const videoRef = useRef<HTMLVideoElement>(null);
  const playbackToggleRef = useRef<HTMLButtonElement>(null);
  const reducedMotion = useReducedMotion();
  const active = slides[index];

  useEffect(() => {
    if (reducedMotion && videoRef.current && !videoRef.current.paused) {
      videoRef.current.pause();
    }
  }, [reducedMotion]);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }

  function selectSlide(nextIndex: number, moveThumbFocus = false) {
    if (nextIndex !== index) setPlaying(false);
    setIndex(nextIndex);
    if (moveThumbFocus) thumbRefs.current[nextIndex]?.focus();
  }

  function prev(moveThumbFocus = false) {
    selectSlide((index - 1 + slides.length) % slides.length, moveThumbFocus);
  }

  function next(moveThumbFocus = false) {
    selectSlide((index + 1) % slides.length, moveThumbFocus);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    const activeEl = document.activeElement;
    const moveThumbFocus =
      thumbRefs.current.includes(activeEl as HTMLButtonElement | null) ||
      activeEl === playbackToggleRef.current;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      prev(moveThumbFocus);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      next(moveThumbFocus);
    }
  }

  return (
    <section
      className={styles.carousel}
      aria-label="Read app media gallery"
      onKeyDown={handleKeyDown}
    >
      <div className={styles.stage}>
        {active.type === "video" ? (
          <>
            <video
              key={active.src}
              ref={videoRef}
              className={styles.stageMedia}
              src={active.src}
              poster={active.poster}
              autoPlay={!reducedMotion}
              loop
              muted
              playsInline
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              aria-label={active.alt}
            />
            <button
              ref={playbackToggleRef}
              type="button"
              className={styles.playbackToggle}
              onClick={togglePlayback}
              aria-label={playing ? "Pause walkthrough video" : "Play walkthrough video"}
            >
              {playing ? (
                <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                  <path d="M5.9 3.917c.653 0 1.183.53 1.183 1.183v5.8c0 .653-.53 1.184-1.183 1.184H4.767c-.654 0-1.184-.53-1.184-1.184V5.1c0-.653.53-1.183 1.184-1.183zm5.334 0c.653 0 1.183.53 1.183 1.183v5.8c0 .653-.53 1.183-1.183 1.183H10.1c-.654 0-1.184-.53-1.184-1.184V5.1c0-.653.53-1.183 1.184-1.183z" />
                </svg>
              ) : (
                <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                  <path d="M4.848 4.69a1.167 1.167 0 0 1 1.8-.98l5.125 3.31c.711.46.711 1.5 0 1.96l-5.125 3.31a1.167 1.167 0 0 1-1.8-.98z" />
                </svg>
              )}
            </button>
          </>
        ) : (
          <Image
            key={active.src}
            className={styles.stageMedia}
            src={active.src}
            alt={active.alt}
            width={active.width}
            height={active.height}
            sizes="(max-width: 1000px) calc(100vw - 40px), 960px"
            priority={index === 0}
          />
        )}
      </div>

      <div className={styles.carouselBar}>
        <div className={styles.thumbs} role="tablist" aria-label="Select preview">
          {slides.map((slide, slideIndex) => {
            const thumbSrc = slide.type === "video" ? slide.poster : slide.src;
            const selected = slideIndex === index;
            return (
              <button
                key={slide.src}
                ref={(el) => { thumbRefs.current[slideIndex] = el; }}
                type="button"
                role="tab"
                tabIndex={selected ? 0 : -1}
                aria-selected={selected}
                aria-label={`Show slide ${slideIndex + 1} of ${slides.length}`}
                className={`${styles.thumbButton} ${selected ? styles.thumbButtonActive : ""}`}
                onClick={() => selectSlide(slideIndex)}
              >
                <Image
                  className={styles.thumbImage}
                  src={thumbSrc}
                  alt=""
                  width={128}
                  height={80}
                  sizes="64px"
                />
              </button>
            );
          })}
        </div>

        <div className={styles.controls}>
          <button
            type="button"
            className={styles.arrowButton}
            onClick={() => prev()}
            aria-label="Previous slide"
          >
            <ChevronLeftIcon />
          </button>
          <span className={styles.counter} aria-live="polite">
            {index + 1} / {slides.length}
          </span>
          <button
            type="button"
            className={styles.arrowButton}
            onClick={() => next()}
            aria-label="Next slide"
          >
            <ChevronRightIcon />
          </button>
        </div>
      </div>
    </section>
  );
}
