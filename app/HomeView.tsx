import FeaturedProjectRow from "./projects/FeaturedProjectRow";
import WebsiteList from "./components/WebsiteList";
import CopyEmail from "./components/CopyEmail";
import Link from "./components/BackpackLink";
import Layout from "./components/Layout";
import { HOME_WRITING, SELECTED_WORKS } from "./homeData";
import styles from "./index.module.css";

function isExternal(href: string) {
  return !href.startsWith("/");
}

export default function Home() {
  return (
    <Layout>
      <div className={styles.intro}>
        <p>
          I am a student at the University of Waterloo and a Partner at{" "}
          <a href="https://www.dormroomfund.com/" target="_blank" rel="noopener noreferrer">
            Dorm Room Fund
          </a>
          .
        </p>
        <p>
          Previously, I built applied AI to help patients get medication at{" "}
          <a className={styles.inlineLink} href="https://forus.com/stories/forus-series-c" target="_blank" rel="noopener noreferrer">
            Forus
          </a>
          , built{" "}
          <a className={styles.inlineLink} href="https://tensorforest.com" target="_blank" rel="noopener noreferrer">
            autonomous firefighting drones
          </a>
          , and worked on <WebsiteList />.
        </p>
        <p>
          Find me on{" "}
          <a href="https://x.com/shayaan_azeem" target="_blank" rel="noopener noreferrer">
            X
          </a>{" "}
          or{" "}
          <a href="https://www.linkedin.com/in/shayaan-azeem" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          , or say hi over <CopyEmail />.
        </p>
      </div>
      <section className={styles.section} aria-labelledby="selected-projects">
        <h2 id="selected-projects">Selected Works</h2>
        <ul className={styles.list}>
          {SELECTED_WORKS.map(project => {
            const external = isExternal(project.href);
            return (
              <li key={project.title}>
                <FeaturedProjectRow project={project}>
                  <div className={styles.projectText}>
                    <Link
                      className={styles.title}
                      href={project.href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                    >
                      {project.title}
                    </Link>
                    <span className={styles.meta}>{project.award || project.period}</span>
                    {project.links ? (
                      <div className={styles.projectLinks}>
                        {project.links.map(link => {
                          const linkExternal = isExternal(link.href);
                          return (
                            <Link
                              key={link.label}
                              href={link.href}
                              target={linkExternal ? "_blank" : undefined}
                              rel={linkExternal ? "noopener noreferrer" : undefined}
                            >
                              {link.label}
                            </Link>
                          );
                        })}
                      </div>
                    ) : null}
                  </div>
                </FeaturedProjectRow>
              </li>
            );
          })}
        </ul>
      </section>
      <section className={styles.section} aria-labelledby="writing">
        <h2 id="writing">Writing</h2>
        <ul className={styles.list}>
          {HOME_WRITING.map(post => {
            const external = isExternal(post.href);
            return (
              <li key={post.href}>
                <Link
                  className={`${styles.row} ${styles.writingRow}`}
                  href={post.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                >
                  <span className={styles.title}>{post.title}</span>
                  <time className={styles.meta} dateTime={post.date}>{post.date.slice(0, 4)}</time>
                </Link>
              </li>
            );
          })}
        </ul>
        <Link className={styles.more} href="/fieldnotes">
          More{" "}
          <svg className={styles.moreChevron} width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m4 6 4 4 4-4" />
          </svg>
        </Link>
      </section>
    </Layout>
  );
}
