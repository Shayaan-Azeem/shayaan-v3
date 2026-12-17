import Image from "next/image";
import type { ReactNode } from "react";
import Link from "../components/BackpackLink";
import type { HomeProject } from "../homeData";
import styles from "../index.module.css";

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
        <Image
          className={styles.projectThumbnail}
          src={project.image}
          alt=""
          width={72}
          height={48}
          sizes="72px"
          loading="eager"
          style={project.thumbnailBackground ? { background: project.thumbnailBackground, objectFit: "contain" } : undefined}
        />
      </Link>
      {children}
    </div>
  );
}
