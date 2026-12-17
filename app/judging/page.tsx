import type { Metadata } from "next";
import Layout from "../components/Layout";
import styles from "../index.module.css";

export const metadata: Metadata = { title: "Judging | Shayaan Azeem" };

export default function Judging() {
  return (
    <Layout>
      <section className={styles.section} aria-labelledby="judging">
        <h2 id="judging">Judging</h2>
        <ul className={styles.list}>
          <li>
            <a className={styles.row} href="https://x.com/shayaan_azeem/status/2102154446033580519" target="_blank" rel="noopener noreferrer">
              <span className={styles.projectText}>
                <span className={styles.title}>General Catalyst Waterloo Hackathon</span>
                <span className={styles.meta}>Judge</span>
              </span>
              <span className={styles.meta}>2026</span>
            </a>
          </li>
          <li>
            <a className={styles.row} href="https://x.com/shayaan_azeem/status/2045915324546007079" target="_blank" rel="noopener noreferrer">
              <span className={styles.projectText}>
                <span className={styles.title}>HackPrinceton</span>
                <span className={styles.meta}>Judge</span>
              </span>
              <span className={styles.meta}>2026</span>
            </a>
          </li>
        </ul>
      </section>
    </Layout>
  );
}
