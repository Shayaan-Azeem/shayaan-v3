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
        <p className={styles.subtitle}>A personal reading app for web, iPhone, and Kindle</p>
        <p className={styles.meta}>2026</p>
      </header>

      <article className={styles.article} aria-label="Read project writeup">
        <div className={styles.prose}>
          <h2>Inspiration</h2>
          <p>
            My reading was split across too many places: browser tabs, PDFs, EPUBs, newsletters,
            and my Kindle. I wanted one calm, minimal reading app in the spirit of Matter and Berry
            eReader where everything I read, highlight, and save lives in one place that I own.
          </p>

          <h2>What it does</h2>
          <p>
            Read keeps books, PDFs, saved web articles, and Kindle items in a single queue at{" "}
            <a href="https://read.shayaanazeem.com" target="_blank" rel="noopener noreferrer">
              read.shayaanazeem.com
            </a>{" "}
            alongside a native SwiftUI iPhone app installed through internal TestFlight. Save a link
            from the browser or the iOS share sheet and it turns into a clean reading copy that
            stays available offline.
          </p>
          <ul>
            <li>Highlights in yellow, green, blue, and rose with passage notes and a highlights sheet</li>
            <li>Focus mode to dim surrounding paragraphs, dark mode, and switchable reading fonts</li>
            <li>Full text search across articles, books, notes, and imported highlights</li>
            <li>Imports from Matter, Pocket, Instapaper, Readwise, and Omnivore, plus Markdown and CSV export</li>
          </ul>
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
          <h2>Kindle sync</h2>
          <p>
            Read connects directly to my Kindle setup running KOReader over Koofr WebDAV. When I
            save a web article, the server can automatically package it as a clean EPUB with
            headings, links, and images and drop it into my Kindle Library folder so it shows up on
            the Kindle. I can also bundle a batch of saved articles into a single EPUB for Send to
            Kindle.
          </p>
          <p>
            Syncing also pulls highlights and notes back from KOReader&apos;s AnnotationSync folder
            and attaches them to the original item in Read, so highlights from my Kindle sit right
            next to highlights from my phone and laptop.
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
          <h2>How it works</h2>
          <p>
            The backend is a Flask app backed by SQLite and a local file vault, served behind Caddy
            and Google OAuth so the library stays private. On desktop it runs as a fast web app with
            offline downloads and a command palette.
          </p>
          <p>
            The SwiftUI iPhone app pairs once through a Google authenticated pairing page and stores
            a bearer device token. From there, the library, highlights, notes, and reading position
            stay in sync across web, phone, and Kindle.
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
