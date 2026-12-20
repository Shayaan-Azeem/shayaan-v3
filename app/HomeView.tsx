import WebsiteList from "./components/WebsiteList";
import CopyEmail from "./components/CopyEmail";
import Layout from "./components/Layout";
import styles from "./index.module.css";

export default function Home() {
  return (
    <Layout className={styles.home}>
      <div className={styles.intro}>
        <p>
          I study Applied Math at the University of Waterloo.
        </p>
        <p>
          Previously, I built applied AI to help patients get medication at{" "}
          <a className={styles.inlineLink} href="https://forus.com/stories/forus-series-c" target="_blank" rel="noopener noreferrer">
            Forus
          </a>{" "}
          and worked on <WebsiteList />.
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
    </Layout>
  );
}
