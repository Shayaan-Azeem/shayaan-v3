import type { Metadata } from "next";
import { Geist } from "next/font/google";
import AsciiFooter from "./components/AsciiFooter";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-geist",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL || "shayaan-v3.vercel.app"}`),
  title: "Shayaan Azeem",
  description: "Shayaan Azeem is a software engineer studying Math and Philosophy at the University of Waterloo. Explore his projects, writing, and communities.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={geist.variable}>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        {children}
        <AsciiFooter />
      </body>
    </html>
  );
}
