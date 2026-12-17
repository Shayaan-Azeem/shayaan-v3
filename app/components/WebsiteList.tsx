"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import styles from "./WebsiteList.module.css";

const websites = [
  { name: "Revision Dojo", href: "https://www.revisiondojo.com/", icon: "/sites/revisiondojo.ico" },
  { name: "OnePrep", href: "https://www.oneprep.com/", icon: "/sites/oneprep.ico" },
  { name: "MathsGenie", href: "https://www.mathsgenie.co.uk/", icon: "/sites/mathsgenie.ico" },
];

export default function WebsiteList() {
  const [open, setOpen] = useState(false);
  const id = useId();
  const wrapper = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!open) return;
    const dismiss = (event: PointerEvent) => {
      if (!wrapper.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  return (
    <span
      ref={wrapper}
      className={styles.wrapper}
      onPointerEnter={event => { if (event.pointerType === "mouse") setOpen(true); }}
      onPointerLeave={event => { if (event.pointerType === "mouse") setOpen(false); }}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}
      onKeyDown={event => { if (event.key === "Escape") { setOpen(false); event.stopPropagation(); } }}
    >
      <button
        type="button"
        className={styles.trigger}
        aria-expanded={open}
        aria-controls={id}
        onFocus={() => setOpen(true)}
        onClick={() => setOpen(true)}
      >edtech websites used by millions of people</button>
      <span id={id} className={styles.panel} hidden={!open}>
        {open ? (
          <span role="list" aria-label="Websites">
            {websites.map(site => (
              <span role="listitem" key={site.href}>
                <a className={styles.siteLink} href={site.href} target="_blank" rel="noopener noreferrer">
                  <Image src={site.icon} alt="" width={16} height={16} unoptimized />
                  <span>{site.name}</span>
                  <span className={styles.arrow} aria-hidden="true">↗</span>
                </a>
              </span>
            ))}
          </span>
        ) : null}
      </span>
    </span>
  );
}
