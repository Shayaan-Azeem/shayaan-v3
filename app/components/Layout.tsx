import type { ReactNode } from "react";
import Link from "./BackpackLink";
import styles from "./Layout.module.css";
import NavIcon from "./NavIcons";

const NAV = [
  { href: "/projects", label: "Projects" },
  { href: "/fieldnotes", label: "Fieldnotes" },
  { href: "/events", label: "Events" },
  { href: "/favourites", label: "Favourites" },
];

const PAGE_TITLES: Record<string, string> = {
  "/projects": "Projects",
  "/fieldnotes": "Fieldnotes",
  "/philosophy": "Philosophy",
  "/events": "Events",
  "/favourites": "Favourites",
};

function SiteHeader({ active }: { active?: string }) {
  const Name = active ? "span" : "h1";

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <Link href="/">
          <Name className={styles.name}>Shayaan Azeem</Name>
        </Link>
        <nav className={styles.nav} aria-label="Main navigation">
          {NAV.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-label={label}
              title={label}
              className={styles.navLink}
              aria-current={active === href ? "page" : undefined}
            >
              <span className={styles.navIcon}>
                <NavIcon href={href} active={active === href} />
              </span>
              <span className={styles.navLabel}>{label}</span>
            </Link>
          ))}
        </nav>
      </header>
    </div>
  );
}

export default function Layout({
  children,
  active,
  className,
  wide = false,
}: {
  children: ReactNode;
  active?: string;
  className?: string;
  wide?: boolean;
}) {
  return (
    <main className={className}>
      <SiteHeader active={active} />
      <div
        id="main-content"
        className={active ? `${styles.innerContent} ${wide ? styles.wideContent : ""}` : `${styles.container} ${styles.content}`}
        tabIndex={-1}
      >
        {active ? <h1 className="sr-only">{PAGE_TITLES[active]}</h1> : null}
        {children}
      </div>
    </main>
  );
}
