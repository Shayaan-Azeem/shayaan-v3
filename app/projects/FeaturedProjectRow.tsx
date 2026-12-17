"use client";

import { useRef, type ReactNode } from "react";
import ThumbnailImage from "../components/ThumbnailImage";
import useReducedMotion from "../components/useReducedMotion";
import { useVideoPlayback } from "../components/videoPlayback";
import Link from "../components/BackpackLink";
import type { HomeProject } from "../homeData";
import styles from "../index.module.css";

function VideoThumbnail({ src, position, poster }: { src: string; position: string; poster: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const paused = useReducedMotion();
  useVideoPlayback({ videoRef, targetRef: videoRef, src, paused });

  return (
    <video
      ref={videoRef}
      className={styles.projectThumbnail}
      style={{ objectPosition: position }}
      src={src}
      poster={poster}
      preload="none"
      muted
      loop
      playsInline
      aria-hidden="true"
    />
  );
}

export default function FeaturedProjectRow({ project, children }: { project: HomeProject; children: ReactNode }) {
  const external = !project.href.startsWith("/");

  return (
    <div className={`${styles.row} ${styles.projectRow}`}>
      <Link
        className={project.cropThumbnail ? `${styles.thumbnailLink} ${styles.croppedThumbnail}` : styles.thumbnailLink}
        href={project.href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        aria-label={`View ${project.title}`}
      >
        {project.thumbnailVideo ? (
          <VideoThumbnail {...project.thumbnailVideo} poster={project.image} />
        ) : (
          <ThumbnailImage
            className={styles.projectThumbnail}
            src={project.image}
            alt=""
            width={72}
            height={48}
            sizes="72px"
            loading="eager"
            style={project.thumbnailBackground ? { background: project.thumbnailBackground, objectFit: "contain" } : undefined}
          />
        )}
      </Link>
      {children}
    </div>
  );
}
