export type HomeProject = {
  title: string;
  image: string;
  thumbnailVideo?: { src: string; position: string };
  thumbnailBackground?: string;
  cropThumbnail?: boolean;
  href: string;
  links?: { label: string; href: string }[];
  period?: string;
  award?: string;
};

export const SELECTED_WORKS: HomeProject[] = [
  {
    title: "Can an agent make money entirely on its own?",
    image: "/fieldnotes/the-trillium-company.jpg",
    thumbnailVideo: { src: "/projects/trillium-peter-preview.mp4", position: "85% center" },
    href: "https://thetrilliumcompany.com/",
    links: [
      { label: "writeup", href: "https://thetrilliumcompany.com/" },
      { label: "thread", href: "https://x.com/shayaan_azeem/status/2121004346750210084?a=INCx5VMDAEBSAwh0G1w&s=20" },
    ],
    period: "2026",
  },
  {
    title: "Teaching agents to automate EHRs",
    image: "/forus/ehr-chart-silhouette.svg",
    href: "https://build.forus.com/ehr-browser-automation-ai-agents",
    period: "2026",
  },
  {
    title: "Street Fighter, but IRL",
    period: "2025",
    image: "/projects/coachbob.jpg",
    href: "https://devpost.com/software/coach-bob",
    links: [{ label: "devpost", href: "https://devpost.com/software/coach-bob" }],
    award: "Hack the North finalist, 2025",
  },
  {
    title: "Arcade machine that can generate any game",
    period: "2026",
    image: "/projects/murph-e-film-thumbnail.webp",
    cropThumbnail: true,
    href: "/murph-e",
    links: [
      { label: "writeup", href: "/murph-e" },
      { label: "tweet", href: "https://x.com/shayaan_azeem/status/2104607392390353362?a=TNUaJEqd8hP126iVc-g&s=20" },
    ],
    award: "Hack the North semi-finalist, 2026",
  },
];

export const HOME_WRITING: { title: string; date: string; href: string }[] = [
  {
    title: "Can an agent make money entirely on its own?",
    date: "2026-11-13",
    href: "https://thetrilliumcompany.com/",
  },
  {
    title: "My Summer at Forus",
    date: "2026-10-15",
    href: "https://x.com/shayaan_azeem/status/2110789903562817941",
  },
  {
    title: "Arcade machine that can generate any game",
    date: "2026-09-20",
    href: "/murph-e",
  },
  {
    title: "Teaching agents to automate EHRs",
    date: "2026-09-12",
    href: "https://build.forus.com/ehr-browser-automation-ai-agents",
  },
  {
    title: "2025 Wrapped: In Pursuit of Global Minima",
    date: "2025-12-31",
    href: "https://shayaanazeem.substack.com/p/2025-wrapped-in-pursuit-of-global",
  },
  {
    title: "No Regrets",
    date: "2025-05-21",
    href: "https://shayaanazeem.substack.com/p/no-regrets",
  },
];
