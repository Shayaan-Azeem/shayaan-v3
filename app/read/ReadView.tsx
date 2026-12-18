import Image from "next/image";
import BackpackLink from "../components/BackpackLink";
import { isPlainNavigation, type BackpackPath } from "../lib/backpackNavigation";
import ReadCarousel from "./ReadCarousel";
import styles from "./read.module.css";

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

export default function ReadView({ from }: { from?: BackpackPath | null }) {
  const hasSource = from === "/" || from === "/projects" || from === "/fieldnotes";
  const backHref = hasSource ? from : "/projects";

  return (
    <main id="main-content" tabIndex={-1}>
      <nav className={styles.navigation} aria-label="Project navigation">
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
        <a href="https://read.shayaanazeem.com" target="_blank" rel="noopener noreferrer">
          read.shayaanazeem.com <ArrowUpRightIcon />
        </a>
      </nav>

      <ReadCarousel />

      <header className={styles.header}>
        <h1 className={styles.title}>Read</h1>
        <p className={styles.subtitle}>A calm personal reading app for web and iPhone</p>
        <p className={styles.meta}>2026</p>
      </header>

      <article className={styles.article} aria-label="Read project writeup">
        <div className={styles.prose}>
          <p>
            I built a personal reading app for EPUBs, PDFs, saved web articles, and Kindle imports.
            It runs as a Flask web app at{" "}
            <a href="https://read.shayaanazeem.com" target="_blank" rel="noopener noreferrer">
              read.shayaanazeem.com
            </a>{" "}
            behind my Google sign in, alongside a native SwiftUI iPhone app installed through
            internal TestFlight.
          </p>
          <p>
            The goal was a quiet, minimal place to read in the spirit of Matter and Berry eReader.
            Save a link from the browser or the iOS share extension and it turns into a clean
            reading copy that stays available offline.
          </p>
        </div>

        <div className={styles.phonePair}>
          <figure className={styles.phoneFrame}>
            <Image
              className={styles.phoneImage}
              src="/read/ios-library.webp"
              alt="Read iPhone library showing books and saved articles"
              width={720}
              height={1565}
              sizes="(max-width: 640px) calc(50vw - 27px), 328px"
            />
          </figure>
          <figure className={styles.phoneFrame}>
            <Image
              className={styles.phoneImage}
              src="/read/ios-reader.webp"
              alt="Read iPhone reader with yellow, green, and blue highlights"
              width={720}
              height={1565}
              sizes="(max-width: 640px) calc(50vw - 27px), 328px"
            />
          </figure>
        </div>

        <div className={styles.prose}>
          <h2>Reading and highlights</h2>
          <p>
            Passages can be highlighted in yellow, green, blue, or rose, with notes attached to any
            highlight and a highlights sheet to scan or jump back to saved lines. You can switch
            reading fonts, read in dark mode, or turn on Focus mode to dim surrounding paragraphs
            while you read.
          </p>
        </div>

        <div className={styles.phoneTrio}>
          <figure className={styles.phoneFrame}>
            <Image
              className={styles.phoneImage}
              src="/read/ios-selection.webp"
              alt="Text selection menu with Highlight, Note, Copy, and Look Up actions"
              width={720}
              height={1565}
              sizes="(max-width: 640px) calc(50vw - 27px), 273px"
            />
          </figure>
          <figure className={styles.phoneFrame}>
            <Image
              className={styles.phoneImage}
              src="/read/ios-highlights.webp"
              alt="Highlights sheet listing saved passages and notes"
              width={720}
              height={1565}
              sizes="(max-width: 640px) calc(50vw - 27px), 273px"
            />
          </figure>
          <figure className={styles.phoneFrame}>
            <Image
              className={styles.phoneImage}
              src="/read/ios-focus.webp"
              alt="Focus mode dimming surrounding paragraphs in light mode"
              width={720}
              height={1565}
              sizes="(max-width: 640px) calc(50vw - 27px), 273px"
            />
          </figure>
        </div>

        <div className={styles.prose}>
          <h2>Sync between web and phone</h2>
          <p>
            The iPhone app pairs with the server once through a Google authenticated pairing page
            and stores a device token. From there, the library, highlights, notes, and reading
            position stay in sync between desktop and phone.
          </p>
        </div>

        <div className={styles.phonePair}>
          <figure className={`${styles.phoneFrame} ${styles.phoneFrameDark}`}>
            <Image
              className={styles.phoneImage}
              src="/read/ios-dark.webp"
              alt="Read iPhone reader in dark mode"
              width={720}
              height={1565}
              sizes="(max-width: 640px) calc(50vw - 27px), 328px"
            />
          </figure>
          <figure className={`${styles.phoneFrame} ${styles.phoneFrameDark}`}>
            <Image
              className={styles.phoneImage}
              src="/read/ios-dark-focus.webp"
              alt="Read iPhone reader in dark Focus mode"
              width={720}
              height={1565}
              sizes="(max-width: 640px) calc(50vw - 27px), 328px"
            />
          </figure>
        </div>

        <footer className={styles.footerLinks}>
          <a href="https://read.shayaanazeem.com" target="_blank" rel="noopener noreferrer">
            read.shayaanazeem.com <ArrowUpRightIcon />
          </a>
        </footer>
      </article>
    </main>
  );
}
