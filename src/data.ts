import type { IconType } from "react-icons";
import {
  SiTypescript,
  SiJavascript,
  SiReact,
  SiExpo,
  SiAngular,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiSocketdotio,
  SiFirebase,
  SiLangchain,
  SiGooglegemini,
  SiGit,
  SiVercel,
  SiRender,
} from "react-icons/si";

export type Note = {
  title: string;
  note: string;
  href?: string;
};

export type TextPart = { text: string; strong?: boolean };

export type LinkItem = { label: string; href: string };

export type Stat = { value: string; label?: string };

export type DetailEntry = { title: string; text: string; tag?: string; href?: string };

export type DetailSection = { heading: string; body?: string; entries?: DetailEntry[] };

export type DetailItem = {
  slug: string;
  title: string;
  note: string;
  description: string;
  /** Screenshot or cover image. Put files in /public (e.g. public/projects/voicedesk.png → "/projects/voicedesk.png"). */
  image?: { src: string; alt: string };
  /** Longer write-up shown under the image, one string per paragraph. */
  details?: string[];
  stats: Stat[];
  sections: DetailSection[];
  links: LinkItem[];
};

export type StackItem = { name: string; icon: IconType };

export const profile = {
  name: "Omkar Warik",
  role: "Full-stack developer and AI builder",
  initials: "OW",
  photo: "/avatar.jpeg",
  about: [
    { text: "I'm a " },
    { text: "full-stack developer", strong: true },
    { text: " who builds " },
    { text: "real-time, AI-powered web apps", strong: true },
    { text: " with the MERN stack." },
  ] as TextPart[],
  basedIn: "Navi Mumbai, India",
  email: "omkarwarik1204@gmail.com",
};


export const projects: DetailItem[] = [
  {
    slug: "voicedesk",
    title: "VoiceDesk",
    note: "A voice-first AI order manager",
    description:
      "A voice-first AI order manager for small shops. Speak an order in Hindi or English, and an AI agent turns it into a structured order.",
    image: { src: "/projects/voicedesk.jpeg", alt: "VoiceDesk app screenshot" },
    details: [
      "VoiceDesk is built for small shop owners who take orders on the go. They speak an order in Hindi or English, Groq Whisper transcribes it, and a LangGraph agent creates or updates the order in PostgreSQL.",
      "The owner stays in control: every change the agent wants to make pauses for them to approve, edit or cancel, and pending approvals survive a page refresh. Clerk login keeps each user's orders private.",
    ],
    stats: [
      { value: "2026" },
      { value: "Live" },
    ],
    sections: [
      {
        heading: "Features",
        entries: [
          { title: "Voice input", text: "Speak orders in Hindi or English; Groq Whisper transcribes them." },
          { title: "AI agent", text: "A LangGraph agent creates and manages orders in PostgreSQL." },
          { title: "Human approval", text: "Every change waits for the owner to approve, edit or cancel it, even after a page refresh." },
          { title: "Private accounts", text: "Clerk login keeps each user's orders private." },
          { title: "Explainable priority", text: "Order priority comes with a reason, and the agent can control the UI filters." },
        ],
      },
      { heading: "Built with", body: "React, TypeScript, Express.js, LangGraph.js, LangChain, PostgreSQL, Groq" },
    ],
    links: [
      { label: "Website", href: "https://voicedesk.omkarwarik1204.workers.dev" },
      { label: "GitHub", href: "https://github.com/omkarwarik02/VoiceDesk" },
    ],
  },
  {
    slug: "quicklist",
    title: "QuickList",
    note: "Hyperlocal marketplace app in React Native",
    description:
      "A hyperlocal marketplace app where small and home businesses list or auction products to nearby buyers.",
    image: { src: "/projects/quicklist.jpeg", alt: "QuickList app screenshot" },
    details: [
      "QuickList helps small and home businesses reach buyers in their own neighbourhood. Sellers list their products, and nearby buyers discover them with geospatial search.",
      "When a buyer finds something they like, they can contact the seller instantly on WhatsApp. Push notifications let buyers know when something new is listed near them.",
    ],
    stats: [
      { value: "2026" },
      { value: "Android app" },
      { value: "Live" },
    ],
    sections: [
      {
        heading: "Features",
        entries: [
          { title: "Nearby listings", text: "Geospatial search shows buyers products from sellers around them." },
          { title: "WhatsApp contact", text: "Buyers reach sellers instantly on WhatsApp." },
          { title: "Push notifications", text: "Alerts when new products are listed nearby." },
        ],
      },
      { heading: "Built with", body: "React Native, Expo, TypeScript, Node.js, Express.js, MongoDB, Firebase" },
    ],
    links: [
      { label: "Download APK", href: "https://github.com/omkarwarik02/QuickList/releases/latest" },
      { label: "GitHub", href: "https://github.com/omkarwarik02/QuickList" },
    ],
  },
  {
    slug: "devlens",
    title: "DevLens",
    note: "AI-powered code review tool",
    description: "An AI-powered code review tool. Paste your code and get detailed feedback on it.",
    image: { src: "/projects/devlens.jpeg", alt: "DevLens app screenshot" },
    details: [
      "Paste your code into DevLens and it returns a detailed AI review: a rating, concrete suggestions for improvement, and the best practices to follow. It works across 6 programming languages.",
    ],
    stats: [
      { value: "2025" },
      { value: "Live" },
      { value: "6", label: "languages" },
    ],
    sections: [
      {
        heading: "Features",
        entries: [
          { title: "AI review", text: "Detailed feedback and a rating for the code you paste." },
          { title: "Suggestions", text: "Concrete improvements and best practices for your code." },
          { title: "6 languages", text: "Reviews code written in six programming languages." },
        ],
      },
      { heading: "Built with", body: "React, TypeScript, Node.js, Express.js, MongoDB, Groq AI" },
    ],
    links: [
      { label: "Website", href: "https://dev-lens-murex.vercel.app/" },
      { label: "GitHub", href: "https://github.com/omkarwarik02/DevLens" },
    ],
  },
];

export const openSource: DetailItem[] = [
  {
    slug: "stark",
    title: "stark",
    note: "My React component library on npm, with 1.1K+ downloads",
    description: "A React component library I built and publish on npm.",
    image: { src: "/open-source/stark.jpeg", alt: "stark showcase website" },
    stats: [
      { value: "2026" },
      { value: "v1.5.0" },
      { value: "1.1K+", label: "npm downloads" },
      { value: "8", label: "components" },
    ],
    sections: [
      {
        heading: "Overview",
        body: "Reusable React components built with TypeScript and Tailwind CSS. Ships full type declarations and supports both ESM and CommonJS.",
      },
      {
        heading: "Components",
        entries: [
          { title: "DynamicIslandNavbar", text: "Floating, Apple-style navbar that expands on hover." },
          { title: "FAQAccordion", text: "Accessible, animated accordion with one item open at a time." },
          { title: "DropdownMenu", text: "Keyboard-accessible dropdown with click-outside detection." },
          { title: "FileDownloadButton", text: "Minimal button for triggering file downloads." },
          { title: "LikeButton", text: "Animated like button with live count tracking." },
          { title: "LogoTooltip", text: "Hoverable logo badge with a tooltip label." },
          { title: "EmailCheck", text: "Email input with live validation as you type." },
          { title: "PasswordStrengthCheck", text: "Password input with a live Weak / Medium / Strong meter." },
        ],
      },
    ],
    links: [
      { label: "npm", href: "https://www.npmjs.com/package/@omkarwarik1204/stark" },
      { label: "Live showcase", href: "https://stark-ui-projects.vercel.app/" },
    ],
  },
  {
    slug: "devboard",
    title: "DevBoard",
    note: "Contributor to an open-source MERN Kanban app",
    description: "An open-source MERN Kanban app. I contribute fixes and features to it.",
    stats: [
      { value: "2026" },
      { value: "Contributor" },
      { value: "3", label: "pull requests" },
    ],
    sections: [
      {
        heading: "How I work on it",
        body: "Each change goes through a Git branch and a pull request with code review, following the repo's conventions.",
      },
      {
        heading: "My contributions",
        entries: [
          {
            title: "AI-powered tag auto-suggestion",
            tag: "PR #127",
            text: "Gemini API + a custom React hook that suggests tags from task content in real time.",
            href: "https://github.com/anoopcodehack/DevBoard/pull/127",
          },
          {
            title: "Priority filter for the Dashboard",
            tag: "PR #341",
            text: "Narrow the board to High, Medium, Low or All priority. Frontend only.",
            href: "https://github.com/anoopcodehack/DevBoard/pull/341",
          },
          {
            title: "Hardened API error handling",
            tag: "PR #105",
            text: "try/catch across API routes so invalid requests no longer crash the server.",
            href: "https://github.com/anoopcodehack/DevBoard/pull/105",
          },
        ],
      },
    ],
    links: [{ label: "Repository", href: "https://github.com/anoopcodehack/DevBoard" }],
  },
];

export const education: Note[] = [
  { title: "PCET NMIET, SPPU", note: "B.E. Computer Engineering · 2021 – 2025" },
];

export const elsewhere: LinkItem[] = [
  { label: "GitHub", href: "https://github.com/omkarwarik02" },
  { label: "LinkedIn", href: "https://linkedin.com/in/omkar-warik-" },
  { label: "npm", href: "https://www.npmjs.com/package/@omkarwarik1204/stark" },
  { label: "Resume", href: "https://drive.google.com/file/d/1oelSIcbp1veehb-FGMxheH26FmZ77y9L/view?usp=sharing" },
  { label: profile.email, href: `mailto:${profile.email}` },
];

export const stack: StackItem[] = [
  { name: "TypeScript", icon: SiTypescript },
  { name: "JavaScript", icon: SiJavascript },
  { name: "React", icon: SiReact },
  { name: "React Native", icon: SiReact },
  { name: "Expo", icon: SiExpo },
  { name: "Angular", icon: SiAngular },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "Express", icon: SiExpress },
  { name: "MongoDB", icon: SiMongodb },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "Socket.IO", icon: SiSocketdotio },
  { name: "Firebase", icon: SiFirebase },
  { name: "LangChain", icon: SiLangchain },
  { name: "Gemini", icon: SiGooglegemini },
  { name: "Git", icon: SiGit },
  { name: "Vercel", icon: SiVercel },
  { name: "Render", icon: SiRender },
];