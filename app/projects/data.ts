export type Project = {
  title: string;
  category: "work" | "project" | "community";
  desc: string | (string | { label: string; href: string })[];
  images: string[];
  href: string;
  video?: string;
  mediaFit?: "contain";
  videoEffect?: "halftone" | "ascii";
  shortMedia?: boolean;
  period?: string;
  overlayLogo?: string;
  overlayText?: string;
};

export const PROJECTS: Project[] = [
  {
    title: "Forus",
    category: "work",
    desc: "I joined Forus as engineer #26, working across browser agents, agent harnesses, and backend infrastructure to help patients get their medication faster. I was there as the company raised its Series B through Series C.",
    images: ["/forus.svg"],
    href: "https://build.forus.com/ehr-browser-automation-ai-agents",
    video: "/projects/forus-preview.mp4",
    overlayLogo: "/projects/forus-light.svg",
    shortMedia: true,
    period: "2026",
  },
  {
    title: "General Learning",
    category: "work",
    desc: "Over Fall 2025, I worked at General Learning as a software engineer. Built and shipped new features used by 600K+ students. Learnt a lot and worked with some of the coolest people.",
    images: ["/projects/revisiondojo.webp"],
    href: "https://www.generallearning.com/",
    video: "/projects/revisiondojo-source.mp4",
    videoEffect: "halftone",
    overlayText: "General Learning",
    period: "2025",
  },
  {
    title: "Read",
    category: "project",
    desc: "A personal reading app for EPUBs, PDFs, saved web articles, and Kindle sync. Built as a Flask web app with a native SwiftUI iPhone app and KOReader WebDAV sync for articles, highlights, and reading position.",
    images: ["/read/hero-tilted-library.webp"],
    href: "/read",
    period: "2026",
  },
  {
    title: "Library",
    category: "project",
    desc: "Built a personal Markdown editor and reading library with Cloudflare Workers. Keeps my writing, books, and blogs in one place, with reading lists and a bookshelf view.",
    images: ["/projects/personal-library.jpg"],
    video: "/projects/personal-library.mp4",
    mediaFit: "contain",
    href: "https://x.com/shayaan_azeem/status/2031429596789285292",
  },
  {
    title: "Do-Eve",
    category: "project",
    desc: "Poke, but for computer use. Built an iMessage agent that can use your laptop for you. It opens apps, runs scripts, organizes files, and handles random tasks just by texting it.",
    images: ["/projects/doeve.webp"],
    href: "https://devpost.com/software/do-eve",
  },
  {
    title: "Coach Bob",
    category: "project",
    desc: "Built Street Fighter, but IRL. An AR pose-based fighting game where you hit targets and get scored in real time. Used Gemini to provide audio feedback and help you train.",
    images: ["/projects/coachbob.jpg"],
    href: "https://devpost.com/software/coach-bob",
    video: "/projects/coachbob-film.mp4",
    videoEffect: "ascii",
  },
  {
    title: "Murph-E",
    category: "project",
    desc: "An arcade machine that turns voice prompts into playable games. Built a custom cabinet around a CRT, generated games with AI, and turned Hack the North badges into multiplayer controllers.",
    images: ["/projects/murph-e.webp"],
    href: "/murph-e",
    video: "/projects/murph-e-preview.mp4",
    videoEffect: "ascii",
    shortMedia: true,
  },
  {
    title: "TensorForest",
    category: "project",
    desc: "Drones that find early forest fire risks. Used remote sensing, NDVI, and onboard ML to detect dangerous vegetation zones and generate orthomosaic risk maps before fires start. Worked with the Town of Oakville to test it.",
    images: ["/projects/tensorforest.jpg"],
    href: "https://tensorforest.com/",
    video: "/projects/tensorforest-film.mp4",
    videoEffect: "ascii",
    shortMedia: true,
  },
  {
    title: "Performative Purity Test",
    category: "project",
    desc: "Shipped a performative purity test that mixed the summer's ‘performative’ trend with the Rice Purity Test. Accidentally went viral and trended on Twitter for two days.",
    images: ["/projects/performativepurity.webp"],
    href: "https://performativepuritytest.com/",
  },
  {
    title: "Teen Builders Club",
    category: "community",
    desc: "Made the community I always wanted. Hosted weekly coworking and demo nights, and built a space for ambitious young people to meet each other and actually build.",
    images: ["/projects/teenbuildersclub.jpg"],
    href: "https://www.teenbuilders.club/",
  },
  {
    title: "Apocalypse Hacks",
    category: "community",
    desc: "Started Canada’s largest high school hackathon with 150 attendees and 40+ projects shipped. Zombie apocalypse theme. Raised $50K from Shopify, DoorDash, and others. Handled outreach, operations, sponsorships, and everything in between.",
    images: ["/projects/apocalypse-hacks.webp"],
    href: "https://apocalypse.hackclub.com/",
  },
  {
    title: "White Oaks Robotics",
    category: "community",
    desc: "Started and scaled my school's robotics team to 100+ members. Built competitive robots, won the Excellence Award five times, and ranked in the top 62 of 2,400 teams worldwide. Handled design reviews, programming, scouting, and operations.",
    images: ["/projects/vex.jpg"],
    href: "https://wossrobotics.ca/",
  },
  {
    title: "uwaterloo.network",
    category: "project",
    desc: [
      "Built a webring for Waterloo friends that inspired students at ",
      { label: "Cornell", href: "http://www.bigred.network/" },
      ", ",
      { label: "Guelph", href: "http://www.uguelph.network/" },
      ", and ",
      { label: "UT Austin", href: "http://www.utexas.network/" },
      " to create .network sites for their own schools. A friend at Columbia bought ",
      { label: "columbia.network", href: "http://www.columbia.network/" },
      " too.",
    ],
    images: ["/projects/uwaterloonetwork.webp"],
    href: "https://uwaterloo.network/",
  },
  {
    title: "Shoppywrapped",
    category: "project",
    desc: "Spotify Wrapped, but for your shopping. Built with Shopify's Shop Mini framework. Shows your top shops, spending, and order history in a clean Stories-style recap. Won the Shopify Toronto Tech Week Hackathon.",
    images: ["/projects/shoppy.webp"],
    href: "https://github.com/ultratrikx/shoppy-wrapped/pulls",
  },
  {
    title: "Vibetype",
    category: "project",
    desc: "Built ‘Dia, but for Arc’ before Dia had sidebar tabs. An AI writing sidekick that lives in your browser. Highlight text to rewrite, expand, or clean it instantly. The sidebar reads your open tabs so it can help you draft much faster.",
    images: ["/projects/vibetype.webp"],
    href: "https://www.gptfixtsfor.me/",
  },
];
