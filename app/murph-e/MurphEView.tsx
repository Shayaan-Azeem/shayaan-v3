import FootnoteLink from "./FootnoteLink";
import BackpackLink from "../components/BackpackLink";
import { isPlainNavigation, type BackpackPath } from "../lib/backpackNavigation";
import styles from "./murph-e.module.css";
import ArticleBody from "./ArticleBody";
import AssemblyDiagram from "./AssemblyDiagram";

const BACK_LABELS = {
  "/": "Home",
  "/projects": "Projects",
  "/fieldnotes": "Fieldnotes",
} as const;

function ArrowLeftIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m12 19-7-7 7-7" />
      <path d="M19 12H5" />
    </svg>
  );
}

function ArrowUpRightIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 7h10v10" />
      <path d="M7 17 17 7" />
    </svg>
  );
}

export default function MurphEView({ from }: { from?: BackpackPath | null }) {
  const hasSource = from === "/" || from === "/projects" || from === "/fieldnotes";
  const backHref = hasSource ? from : "/fieldnotes";
  return (
    <main id="main-content" tabIndex={-1}>
      <nav className={styles.articleNavigation} aria-label="Article navigation">
        <BackpackLink
          href={backHref}
          onClick={(event) => {
            if (!hasSource || !isPlainNavigation(event, event.currentTarget.target, event.currentTarget.hasAttribute("download"))) return;
            event.preventDefault();
            window.history.back();
          }}
        >
          <ArrowLeftIcon /> {BACK_LABELS[backHref]}
        </BackpackLink>
        <a href="https://devpost.com/software/arcade-l34jba" target="_blank" rel="noopener noreferrer">
          Devpost <ArrowUpRightIcon />
        </a>
      </nav>
      <div className={styles.openingModel}>
        <AssemblyDiagram />
      </div>
      <header className={styles.hero}>
        <h1 className={styles.heroTitle}>Murph-E Arcade</h1>
        <p className={styles.heroMeta}>Hack the North 2026</p>
        <p className={`${styles.heroMeta} ${styles.team}`}>
          Team: <a href="https://x.com/zanebeeai" target="_blank" rel="noopener noreferrer">Zane Beeai</a>,{" "}
          <a href="https://x.com/sahitid_" target="_blank" rel="noopener noreferrer">Sahiti Dasari</a>, and{" "}
          <a href="https://x.com/tpypan" target="_blank" rel="noopener noreferrer">Tony Pan</a>.
        </p>
      </header>
      <article className={styles.article} aria-label="Murph-E Arcade fieldnote">
        <div className={styles.prose}>
          <ArticleBody />
        </div>

        <section className={styles.footnotes} aria-label="Footnotes" role="doc-endnotes">
          <ol>
            <li id="murphy-note" tabIndex={-1}>
              Murphy’s law is usually phrased as “Anything that can go wrong will go wrong.” In <a href="https://clip.cafe/interstellar-2014/murphys-law/t/8" target="_blank" rel="noopener noreferrer"><em>Interstellar</em></a>, Cooper and his wife name their daughter Murphy (Murph) after it. Cooper gives it a more hopeful meaning: “Whatever can happen, will happen.” That’s the sense of possibility behind Murph-E. <FootnoteLink href="#murphy-note-ref" aria-label="Back to footnote reference" role="doc-backlink">↩</FootnoteLink>
            </li>
          </ol>
        </section>
        <footer className={styles.links}>
          <a href="https://www.youtube.com/watch?v=EvnDM0o6ku0" target="_blank" rel="noopener noreferrer">Demo <ArrowUpRightIcon /></a>
          <a href="https://devpost.com/software/arcade-l34jba" target="_blank" rel="noopener noreferrer">Devpost <ArrowUpRightIcon /></a>
        </footer>
      </article>
    </main>
  );
}
