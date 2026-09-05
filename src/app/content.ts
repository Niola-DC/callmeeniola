export const socials = {
  github: "https://github.com/Niola-DC",
  linkedin: "https://www.linkedin.com/in/eniola-c-fanegan-a50996234",
  x: "https://x.com/eniola_merem",
  email: "callmeeniola@gmail.com",
};

export type Project = {
  n: string;
  index: string;
  name: string;
  meta: string;
  href: string;
  image: string;
  caption: string;
  problem: string;
  approach: string;
  result: string | { fig: string; text: string };
  tech: string[];
};

export const projects: Project[] = [
  {
    n: "01",
    index: "01 / MARKSCERTIFY",
    name: "MarksCertify",
    meta: "Software Engineer · Build time 8h",
    href: "https://marks-certify-home.vercel.app/",
    image: "/images/markscertify.png",
    caption: "Fig. 01 — MarksCertify · waitlist landing",
    problem:
      "Institutions had no simple way to join the MarksCertify waitlist and become its first users.",
    approach:
      "Built the waitlist landing page — a clear pitch and a low-friction sign-up wired to a live back end.",
    result: "The waitlist is open and collecting early institutions ahead of launch.",
    tech: ["Next.js", "Airtable"],
  },
  {
    n: "02",
    index: "02 / PAYSKUL",
    name: "PaySkul",
    meta: "Frontend Developer · Build time 18h",
    href: "https://payskul.com",
    image: "/images/pay.png",
    caption: "Fig. 02 — PaySkul · Offical site",
    problem: "PaySkul's app needed a landing page to engage users and show how it works.",
    approach:
      "Built a pixel-perfect site with a jump-to-top/bottom control, an API newsletter sign-up, and video served from AWS S3.",
    result: "A fast marketing site users can move through, plus a reusable navigation pattern.",
    tech: ["React.js", "AWS S3", "REST API"],
  },
  {
    n: "03",
    index: "03 / LEANKS SERVICES",
    name: "Leanks Services",
    meta: "Website Developer · Build time 24h",
    href: "https://leank-services.vercel.app/",
    image: "/images/leanks.png",
    caption: "Fig. 03 — Leanks Services · logistics brand",
    problem:
      "A shipping and logistics brand needed a landing page that explains its offer to clients.",
    approach:
      "Designed and built the marketing site end to end, with a clear services story and a direct enquiry path.",
    result: { fig: "+38%", text: "increase in client enquiries." },
    tech: ["React.js", "Mailchimp"],
  },
  {
    n: "04",
    index: "04 / WEDDING EXPERIENCE",
    name: "Wedding Experience",
    meta: "Olukorede & Oghenevize · Designer & Developer · 12h",
    href: "https://olukorede-and-oghenevize.vercel.app/",
    image: "/images/olukorede.png",
    caption: "Fig. 04 — Wedding Experience · Olukorede & Oghenevize",
    problem:
      "A wedding needed a digital invitation so guests could follow the day without printed programs.",
    approach:
      "Designed and built the full experience — schedule, live countdown, and photo gallery in a calm editorial layout.",
    result: "Guests follow the day from their phones and the couple prints nothing.",
    tech: ["Next.js", "Vercel"],
  },
];

export const whatIDo = [
  {
    key: "A",
    title: "Frontend",
    body: "Interfaces that are fast, accessible, and pixel-accurate — built to match the design exactly.",
    tech: ["React", "Next.js", "TypeScript", "Tailwind"],
  },
  {
    key: "B",
    title: "Full-stack",
    body: "APIs, data, and third-party integrations wired end to end, so the front end has something real to talk to.",
    tech: ["Node", "REST", "SQL", "Cloud"],
  },
  {
    key: "C",
    title: "Mobile",
    body: "Cross-platform apps that feel native on both platforms, from one codebase.",
    tech: ["React Native"],
  },
  {
    key: "D",
    title: "Product",
    body: "Scoping and shaping rough ideas into something shippable — deciding what to cut to make the deadline.",
    tech: ["Scoping", "Prototyping", "Shipping"],
  },
];

export const experience = [
  {
    year: "2026",
    org: "Stealth Startup",
    place: "Remote",
    meta: "Mobile Developer — 2026 → Present",
    summary:
      "Building the mobile app for a new social platform — a place for communities to rave about sports, crypto, building in tech, and creating content. Working in React Native, TypeScript, Tailwind CSS, and API integration.",
  },
  {
    year: "2025",
    org: "PaySkul",
    place: "Remote",
    meta: "Web Designer, Frontend Developer — Jan 2025 → Aug 2026",
    summary:
      "Designed and built responsive interfaces with React.js, Vite, and Tailwind CSS for seamless cross-device performance. Worked closely with backend developers to consume REST APIs with clean data handling and state management.",
  },
  {
    year: "2024",
    org: "Learn, Play & Grow",
    place: "Lagos",
    meta: "Computing, Tech Instructor — Jun 2024 → Present",
    summary:
      "Designed and delivered an HTML and digital-content curriculum for young learners using child-friendly tools. Built differentiated strategies for mixed-ability pupils and guided them through their first real web projects.",
  },
  {
    year: "2023",
    org: "NIIT Institute of Technology",
    place: "Lagos",
    meta: "MMS, Java Faculty — Mar 2023 → Aug 2025",
    summary:
      "Delivered instruction and hands-on support across programming languages and frameworks, lifting students' technical proficiency by around 70%. Ran group projects to build teamwork and collaboration.",
  },
];

export const posts = [
  {
    href: "https://lnkd.in/p/erZxznGg",
    channel: "LinkedIn",
    kind: "Build log",
    title: "I'm building a SaaS. In public. Starting today.",
    dek: "MarksCertify, week 1 — backend-first with Next.js + Supabase, Claude as daily co-pilot, solo build. The messy parts included.",
    go: "Read on LinkedIn ↗",
  },
  {
    href: "https://www.linkedin.com/posts/eniola-c-fanegan-a50996234_not-every-product-should-become-a-startup-ugcPost-7485606528742322190-Ular",
    channel: "LinkedIn",
    kind: "Essay",
    title: "Not every product should become a startup",
    dek: "Feature → Product → Business → Startup. Most founders try to skip the first three steps.",
    go: "Read on LinkedIn ↗",
  },
  {
    href: "https://lnkd.in/p/edWER62C",
    channel: "LinkedIn",
    kind: "Essay",
    title: "What happens after the certificate?",
    dek: "Is a CS degree worth it in Nigeria? The degree opens the door — projects, one deep language, and being able to explain your work get you through it.",
    go: "Read on LinkedIn ↗",
  },
  {
    href: "https://x.com/eniola_merem/status/2080193320794329226",
    channel: "X",
    kind: "Note",
    title: "JWTs are a name tag, not a locked briefcase",
    dek: "A JWT is base64 and signed, not encrypted. Anyone can read it in seconds — never put secrets in one.",
    go: "Read on X ↗",
  },
  {
    href: "https://x.com/eniola_merem/status/2081370344120537136",
    channel: "X",
    kind: "Thread",
    title: "Life hacks I work by, building remotely",
    dek: "Optimize your understanding before your code. Fundamentals compound; tutorials expire. And learn to communicate.",
    go: "Read on X ↗",
  },
];

export const testimonials = [
  {
    quote:
      "Eniola took a rough brief and turned it into something we could ship in days, not weeks.",
    by: "Korede · Client",
  },
  {
    quote:
      "Clean handoff, clear communication, and the build just worked. We barely touched it after launch.",
    by: "Muyiwa · Founder",
  },
  {
    quote:
      "She cares about the small stuff — the spacing, the loading, the details most people skip.",
    by: "James · Client",
  },
];
