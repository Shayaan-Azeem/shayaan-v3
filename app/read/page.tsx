import type { Metadata } from "next";
import BackpackSite from "../components/BackpackSite";
import { BACKPACK_ROUTES } from "../lib/backpackNavigation";

const project = BACKPACK_ROUTES["/read"];

export const metadata: Metadata = {
  ...project,
  metadataBase: new URL(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL || "shayaan-v3.vercel.app"}`),
  openGraph: {
    ...project,
    type: "article",
    images: [{ url: "/read/hero-tilted-library.webp", width: 1600, height: 1000, alt: "Read iPhone library view" }],
  },
  twitter: {
    ...project,
    card: "summary_large_image",
    images: ["/read/hero-tilted-library.webp"],
  },
};

export default function Page() {
  return <BackpackSite initialPath="/read" />;
}
