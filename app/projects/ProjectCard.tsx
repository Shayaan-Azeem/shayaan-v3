import BackpackLink from "../components/BackpackLink";
import styles from "../page.module.css";
import type { Project } from "./data";
import ProjectMedia from "./ProjectMedia";

export default function ProjectCard({
  project,
  mediaSizes,
  eager = false,
}: {
  project: Project;
  mediaSizes: string;
  eager?: boolean;
}) {
  return (
    <article
      className={`${styles.homeProjectCard} ${styles.projectsPageCard}`}
    >
      <ProjectMedia project={project} sizes={mediaSizes} eager={eager} />
      <BackpackLink
        className={styles.projectCardTextLink}
        href={project.href}
        target={project.href.startsWith("/") ? undefined : "_blank"}
        rel={project.href.startsWith("/") ? undefined : "noopener noreferrer"}
      >
        <h2 className={styles.homeProjectTitle}>
          {project.title}
          {project.period ? (
            <span className={styles.homeProjectPeriod}>
              {project.period}
            </span>
          ) : null}
        </h2>
        {typeof project.desc === "string" ? (
          <span className={styles.homeProjectDesc}>{project.desc}</span>
        ) : null}
      </BackpackLink>
      {Array.isArray(project.desc) ? (
        <p className={styles.homeProjectDesc}>
          {project.desc.map((part, index) => typeof part === "string" ? part : (
            <a key={index} className={styles.projectDescriptionLink} href={part.href} target="_blank" rel="noopener noreferrer">
              {part.label}
            </a>
          ))}
        </p>
      ) : null}
    </article>
  );
}
