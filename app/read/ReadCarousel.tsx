"use client";

import Image from "next/image";
import { useState, type KeyboardEvent } from "react";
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

// Replace the first slide with `{ type: "video", src: "/read/hero-tilted-library.mp4", poster: "/read/hero-tilted-library.webp", ... }`
// once the tilted phone video is ready.
export const HERO_SLIDES: CarouselSlide[] = [
  {
    type: "image",
    src: "/read/hero-tilted-library.webp",
    alt: "Read iPhone library view on a tilted phone",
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
  const active = slides[index];

  function prev() {
    setIndex((current) => (current - 1 + slides.length) % slides.length);
  }

  function next() {
    setIndex((current) => (current + 1) % slides.length);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      prev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      next();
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
          <video
            key={active.src}
            className={styles.stageMedia}
            src={active.src}
            poster={active.poster}
            autoPlay
            loop
            muted
            playsInline
            aria-label={active.alt}
          />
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
                type="button"
                role="tab"
                aria-selected={selected}
                aria-label={`Show slide ${slideIndex + 1} of ${slides.length}`}
                className={`${styles.thumbButton} ${selected ? styles.thumbButtonActive : ""}`}
                onClick={() => setIndex(slideIndex)}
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
            onClick={prev}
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
            onClick={next}
            aria-label="Next slide"
          >
            <ChevronRightIcon />
          </button>
        </div>
      </div>
    </section>
  );
}
