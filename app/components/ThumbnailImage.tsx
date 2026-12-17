import Image, { type ImageProps } from "next/image";
import styles from "./ThumbnailImage.module.css";

export default function ThumbnailImage(props: ImageProps) {
  if (props.src !== "/forus/ehr-chart-silhouette.svg") return <Image {...props} />;

  return (
    <>
      <Image {...props} className={`${props.className ?? ""} ${styles.screens}`} />
      <svg className={styles.overlay} viewBox="0 0 300 200" aria-hidden="true">
        <g className={styles.agent} fill="#5e37d7">
          <path d="M0 0L4 19L9 12L18 9Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
          <rect x="15" y="15" width="94" height="18" rx="3"/>
          <svg x="15" y="15" width="94" height="18" overflow="hidden">
            <g className={styles.status} fontFamily="Arial, sans-serif" fill="white" textAnchor="middle" fontSize="10.5" fontWeight="bold">
              <text x="47" y="12.5">Finding records…</text>
              <text x="47" y="30.5">Opening chart…</text>
              <text x="47" y="48.5">Reviewing labs…</text>
            </g>
          </svg>
        </g>
      </svg>
    </>
  );
}
