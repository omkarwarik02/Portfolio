import { lazy, Suspense } from "react";
import {
  SquareTerminal,
  Users,
  Mail,
  FileUserIcon,
  Link2,
  Code,
  GitBranch,
  ShieldCheck,
  Sparkles,
  ListFilter,
  Database,
  Zap,
  Download,
  PanelTop,
  ChevronsUpDown,
  MousePointerClick,
  Heart,
  Info,
  KeyRound,
  Plus,
  X,
} from "lucide-react";
import { LogoTooltip } from "@omkarwarik1204/stark";
import "@omkarwarik1204/stark/style.css";
import {
  SiJavascript,
  SiTypescript,
  SiOpenjdk,
  SiReact,
  SiAngular,
  SiHtml5,
  SiCss,
  SiMaterialdesign,
  SiPrimeng,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiDrizzle,
  SiPostgresql,
  SiClerk,
  SiLanggraph,
  SiLangchain,
  SiCloudflare,
  SiDigitalocean,
  SiSocketdotio,
  SiOpenapiinitiative,
  SiBetterauth,
  SiGooglegemini,
  SiExpo,
  SiFirebase,
  SiGithubactions,
  SiGit,
  SiGithub,
  SiPostman,
  SiVercel,
  SiRender,
} from "react-icons/si";
import Devlens from "../assets/Devlens.jpeg";
import VoiceDesk from "../assets/VoiceDesk.jpeg";
import QuickList from "../assets/QuickList.jpeg";
import emoji from "../assets/emoji.jpeg";
import Reveal from "./Reveal";
import {
  MorphingDialog,
  MorphingDialogTrigger,
  MorphingDialogContainer,
  MorphingDialogContent,
  MorphingDialogClose,
  MorphingDialogTitle,
  MorphingDialogSubtitle,
  MorphingDialogDescription,
  MorphingDialogImage,
} from "./MorphingDialog";

const projects = [
  {
    title: "VoiceDesk",
    subtitle: "Voice-first AI order manager",
    image: VoiceDesk,
    imageClassName: "object-cover object-top",
    description:
      "Voice-first AI order manager for small shops. Owners speak orders in Hindi or English, Groq Whisper transcribes them, and a LangGraph agent manages orders in PostgreSQL. Every write pauses for the owner to approve, edit or cancel, and approvals survive refreshes. Clerk login keeps each user's orders private, with explainable order priority and agent-driven UI filters.",
    tech: "React | TypeScript | Express.js | LangGraph.js | LangChain | PostgreSQL | Groq",
    primaryLink: {
      href: "https://voicedesk.omkarwarik1204.workers.dev",
      label: "Website",
      Icon: Link2,
    },
    source: "https://github.com/omkarwarik02/VoiceDesk",
  },
  {
    title: "QuickList",
    subtitle: "Hyperlocal marketplace app",
    image: QuickList,
    // Tall phone screenshot: show it whole on a neutral panel instead of cropping.
    imageClassName: "object-contain bg-[#f5f5f5]",
    description:
      "Hyperlocal marketplace app for small and home businesses. Sellers list products, nearby buyers discover them with geospatial search, and connect instantly on WhatsApp, with push notifications for new listings nearby.",
    tech: "React Native | Expo | TypeScript | Node.js | Express.js | MongoDB | Firebase",
    primaryLink: {
      href: "https://github.com/omkarwarik02/QuickList/releases/latest",
      label: "Download APK",
      Icon: Download,
    },
    source: "https://github.com/omkarwarik02/QuickList",
  },
  {
    title: "DevLens",
    subtitle: "AI-powered code review tool",
    image: Devlens,
    imageClassName: "object-cover object-left-top",
    description:
      "AI-powered code review tool. Paste your code, get detailed AI feedback with ratings, suggestions, and best practices across 6 languages.",
    tech: "React | TypeScript | Node.js | Express.js | MongoDB | Groq AI",
    primaryLink: {
      href: "https://dev-lens-murex.vercel.app/",
      label: "Website",
      Icon: Link2,
    },
    source: "https://github.com/omkarwarik02/DevLens",
  },
];

function ProjectDialog({ project }) {
  const { Icon: PrimaryIcon } = project.primaryLink;

  return (
    <MorphingDialog transition={{ type: "spring", bounce: 0.05, duration: 0.25 }}>
      <MorphingDialogTrigger
        style={{ borderRadius: "16px" }}
        className="flex w-full flex-col overflow-hidden border border-[#ebebeb] bg-white"
      >
        <MorphingDialogImage
          src={project.image}
          alt={`${project.title} project`}
          className={`h-56 w-full ${project.imageClassName}`}
        />
        <div className="flex grow flex-row items-end justify-between px-4 py-3">
          <div className="text-left">
            <MorphingDialogTitle className="font-bold text-[#111111]">
              {project.title}
            </MorphingDialogTitle>
            <MorphingDialogSubtitle className="text-sm text-[#444748]">
              {project.subtitle}
            </MorphingDialogSubtitle>
          </div>
          <button
            type="button"
            className="relative ml-1 flex h-7 w-7 shrink-0 select-none items-center justify-center rounded-lg border border-[#ebebeb] text-[#444748] transition-colors hover:bg-[#f5f5f5] hover:text-[#111111] active:scale-[0.98]"
            aria-label={`Open ${project.title} details`}
          >
            <Plus size={14} />
          </button>
        </div>
      </MorphingDialogTrigger>
      <MorphingDialogContainer>
        <MorphingDialogContent
          style={{ borderRadius: "24px" }}
          className="pointer-events-auto relative flex max-h-[90vh] w-full flex-col overflow-y-auto border border-[#ebebeb] bg-white sm:w-[560px]"
        >
          <MorphingDialogImage
            src={project.image}
            alt={`${project.title} project`}
            className={`h-72 w-full shrink-0 sm:h-80 ${project.imageClassName}`}
          />
          <div className="p-6 text-left">
            <MorphingDialogTitle className="text-2xl font-bold text-[#111111]">
              {project.title}
            </MorphingDialogTitle>
            <MorphingDialogSubtitle className="text-[#444748]">
              {project.subtitle}
            </MorphingDialogSubtitle>
            <MorphingDialogDescription
              disableLayoutAnimation
              variants={{
                initial: { opacity: 0, scale: 0.8, y: 100 },
                animate: { opacity: 1, scale: 1, y: 0 },
                exit: { opacity: 0, scale: 0.8, y: 100 },
              }}
            >
              <p className="mt-3 text-sm text-[#444748] md:text-base">
                {project.description}
              </p>
              <small className="mt-3 block font-bold tracking-widest">
                {project.tech}
              </small>
              <div className="mt-3 flex items-center gap-4">
                <a
                  href={project.primaryLink.href}
                  target="_blank"
                  className="flex flex-row items-center gap-1"
                >
                  <PrimaryIcon size={14} className="text-[#7C3AED]" />
                  <small className="font-bold text-[#7C3AED]">
                    {project.primaryLink.label}
                  </small>
                </a>
                <a
                  href={project.source}
                  target="_blank"
                  className="flex flex-row items-center gap-1"
                >
                  <Code size={14} />
                  <small className="font-bold">Source</small>
                </a>
              </div>
            </MorphingDialogDescription>
          </div>
          <MorphingDialogClose className="top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#111111] shadow-sm">
            <X size={16} />
          </MorphingDialogClose>
        </MorphingDialogContent>
      </MorphingDialogContainer>
    </MorphingDialog>
  );
}

const skills = [
  { label: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
  { label: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
  { label: "Java", Icon: SiOpenjdk, color: "#437291" },
  { label: "React", Icon: SiReact, color: "#61DAFB" },
  { label: "React Native", Icon: SiReact, color: "#61DAFB" },
  { label: "Expo", Icon: SiExpo, color: "#000020" },
  { label: "Angular", Icon: SiAngular, color: "#DD0031" },
  { label: "Html", Icon: SiHtml5, color: "#E34F26" },
  { label: "CSS", Icon: SiCss, color: "#663399" },
  { label: "Angular Material", Icon: SiMaterialdesign, color: "#757575" },
  { label: "PrimeNG", Icon: SiPrimeng, color: "#0EA5E9" },
  { label: "Tailwind CSS", Icon: SiTailwindcss, color: "#06B6D4" },
  { label: "Motion Primitives", Icon: Sparkles, color: "#000000" },
  { label: "Node.js", Icon: SiNodedotjs, color: "#339933" },
  { label: "Express.js", Icon: SiExpress, color: "#000000" },
  { label: "MongoDB", Icon: SiMongodb, color: "#47A248" },
  { label: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
  { label: "SQL", Icon: Database, color: "#4479A1" },
  // Drizzle's brand lime (#C5F74F) is too faint on the white background.
  { label: "Drizzle ORM", Icon: SiDrizzle, color: "#000000" },
  { label: "Socket.IO", Icon: SiSocketdotio, color: "#010101" },
  { label: "REST API", Icon: SiOpenapiinitiative, color: "#6BA539" },
  { label: "Better Auth", Icon: SiBetterauth, color: "#000000" },
  { label: "Firebase Auth", Icon: SiFirebase, color: "#FFCA28" },
  { label: "Clerk", Icon: SiClerk, color: "#6C47FF" },
  { label: "LangGraph.js", Icon: SiLanggraph, color: "#1C3C3C" },
  { label: "LangChain", Icon: SiLangchain, color: "#1C3C3C" },
  { label: "Groq API", Icon: Zap, color: "#F55036" },
  { label: "Gemini API", Icon: SiGooglegemini, color: "#8E75B2" },
  { label: "Git", Icon: SiGit, color: "#F05032" },
  { label: "Github", Icon: SiGithub, color: "#181717" },
  { label: "Postman", Icon: SiPostman, color: "#FF6C37" },
  { label: "Vercel", Icon: SiVercel, color: "#000000" },
  { label: "Render", Icon: SiRender, color: "#46E3B7" },
  { label: "Cloudflare", Icon: SiCloudflare, color: "#F38020" },
  { label: "DigitalOcean", Icon: SiDigitalocean, color: "#0080FF" },
  { label: "GitHub Actions", Icon: SiGithubactions, color: "#2088FF" },
];

const starkComponents = [
  {
    name: "DynamicIslandNavbar",
    desc: "Floating, Apple-style navbar that expands horizontally on hover.",
    icon: PanelTop,
    color: "bg-[#7C3AED]",
  },
  {
    name: "FAQAccordion",
    desc: "Accessible, animated accordion, one item open at a time.",
    icon: ChevronsUpDown,
    color: "bg-blue-500",
  },
  {
    name: "DropdownMenu",
    desc: "Keyboard-accessible dropdown with click-outside detection.",
    icon: MousePointerClick,
    color: "bg-[#DC2626]",
  },
  {
    name: "FileDownloadButton",
    desc: "Minimal, customizable button for triggering file downloads.",
    icon: Download,
    color: "bg-emerald-600",
  },
  {
    name: "LikeButton",
    desc: "Animated like/heart button with live, controlled count tracking.",
    icon: Heart,
    color: "bg-pink-500",
  },
  {
    name: "LogoTooltip",
    desc: "Hoverable logo badge with a tooltip label, used for the Stack section above.",
    icon: Info,
    color: "bg-amber-500",
  },
  {
    name: "EmailCheck",
    desc: "Email input with live regex validation feedback as you type.",
    icon: Mail,
    color: "bg-cyan-600",
  },
  {
    name: "PasswordStrengthCheck",
    desc: "Password input with a live Weak / Medium / Strong strength meter.",
    icon: KeyRound,
    color: "bg-orange-600",
  },
];

const GitHubCalendar = lazy(() =>
  import("react-github-calendar").then((m) => ({ default: m.GitHubCalendar }))
);

function Hero() {
  return (
    <>
      <div className="mt-16 md:mt-34 mb-8 flex flex-col items-center">
        <div className="w-full max-w-[672px] px-4 md:px-6">
          {/** first div*/}
          <Reveal className="flex flex-row justify-between items-center">
            <img
              src={emoji}
              alt="omkar"
              className="w-16 h-16 rounded-full object object-cover"
            ></img>
            <div className="flex items-center gap-1.5 rounded-full bg-green-100 px-2.5 py-1 text-xs font-medium text-green-800">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500"></span>
              Open to work
            </div>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col items-start mt-5">
            <h1 className="text-2xl md:text-[32px] font-bold">
              hi, i'm omkar 👋
            </h1>
            <small className="text-[#444748] mt-1">
              Full Stack Developer · MERN Stack · Pune, India
            </small>
            <div className="mt-3 flex flex-row flex-wrap gap-2 items-center">
              <a
                href="https://github.com/omkarwarik02"
                target="_blank"
                className="p-2 border border-[#ebebeb] rounded-lg hover:bg-[#f5f3f3]"
              >
                <SquareTerminal size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/omkar-warik-7360b122b/"
                target="_blank"
                className="p-2 border border-[#ebebeb] rounded-lg hover:bg-[#f5f3f3]"
              >
                <Users size={18} />
              </a>
              <a
                href="mailto:omkarwarik1204@gmail.com"
                className="p-2 border border-[#ebebeb] rounded-lg hover:bg-[#f5f3f3]"
              >
                <Mail size={18} />
              </a>
              <a
                href="https://drive.google.com/drive/u/0/folders/1DqN8PBwxi4jSlY5aI3n5gJ168PffXmkz"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-[#111111] rounded-lg flex items-center gap-2 cursor-pointer hover:opacity-90"
              >
                <FileUserIcon size={18} className="text-white" />
                <span className="text-white text-xs font-medium">Resume</span>
              </a>
            </div>
          </Reveal>

          {/**2nd div */}
          <Reveal id="about" className="mt-10 flex flex-col items-start">
            <h1 className="text-[24px] font-bold">About</h1>

            <p className="mt-3 text-[#444748] text-left text-sm md:text-base">
              Full-stack developer with hands-on experience building and
              deploying real-time, AI-powered web applications. I work across
              the MERN stack (React, Node.js, Express, MongoDB). I enjoy
              solving real problems and shipping
              production-ready products. Currently open to entry-level
              full-stack roles.
            </p>
          </Reveal>
          {/**line */}
          <hr className="border-t border-[#ebebeb] my-8" />
          <Reveal className="flex flex-col items-start">
            <h1 className="text-[24px] font-bold">Education</h1>
            <div className="flex flex-row items-center gap-4 py-4">
              <div className="rounded-full bg-purple-600 h-[48px] w-[48px] justify-center items-center flex flex-row shrink-0">
                <span className="text-white font-bold text-sm">N</span>
              </div>
              <div className="flex flex-col">
                <h1 className="font-bold text-left">PCET NMIET, SPPU</h1>
                <small className="text-[#444748]">
                  B.E. Computer Engineering · 2021–2025 · CGPA 7.07
                </small>
              </div>
            </div>
            <div className="flex flex-row items-center gap-4 py-4">
              <div className="rounded-full bg-blue-500 h-[48px] w-[48px] justify-center items-center flex flex-row shrink-0">
                <span className="text-white font-bold text-sm">R</span>
              </div>
              <div className="flex flex-col">
                <h1 className="font-bold text-left">
                  Reliance Foundation School
                </h1>
                <small className="text-[#444748]">
                  HSC · Maharashtra State Board · 2021 · 76.67%
                </small>
              </div>
            </div>
            <div className="flex flex-row items-center gap-4 py-4">
              <div className="rounded-full bg-blue-500 h-[48px] w-[48px] justify-center items-center flex flex-row shrink-0">
                <span className="text-white font-bold text-sm">R</span>
              </div>
              <div className="flex flex-col">
                <h1 className="font-bold text-left">
                  Reliance Foundation School
                </h1>
                <small className="text-[#444748]">
                  SSC · Maharashtra State Board · 2019 · 82%
                </small>
              </div>
            </div>
          </Reveal>
          <hr className="border-t border-[#ebebeb] my-8" />
          <Reveal className="flex flex-col items-start">
            <h1 className="text-[24px] font-bold">Stack</h1>

            <div className="flex flex-wrap gap-4 mt-4">
              {skills.map(({ label, Icon, color }) => (
                <LogoTooltip
                  key={label}
                  label={label}
                  size={28}
                  logo={<Icon color={color} size={28} />}
                />
              ))}
            </div>
          </Reveal>
          <hr className="border-t border-[#ebebeb] my-8" />
          <Reveal className="flex flex-col items-start w-full">
            <h1 className="text-[24px] font-bold">Open Source Packages</h1>
            <div className="flex mt-5 flex-col items-start w-full">
              <div className="flex flex-row items-center justify-between flex-wrap gap-2 w-full">
                <h1 className="font-bold">
                  📦 @omkarwarik1204/stark{" "}
                  <span className="ml-3 text-sm font-light">
                    (React Component Library)
                  </span>
                </h1>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="rounded-full bg-[#f4f4f5] px-2.5 py-1 text-xs font-bold text-[#111111]">
                    v1.5.0
                  </span>
                  <div className="flex items-center gap-1.5 rounded-full bg-[#f4f4f5] px-2.5 py-1 text-xs font-bold text-[#7C3AED]">
                    <Download size={12} />
                    568+ downloads across all versions
                  </div>
                </div>
              </div>
              <p className="text-left mt-3 text-[#444748] text-sm md:text-base">
                A collection of reusable React components built with TypeScript
                and Tailwind CSS. Designed to streamline UI development with
                production-ready components.
              </p>

              <p className="mt-5 font-bold text-sm">Components</p>
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
                {starkComponents.map(({ name, desc, icon: Icon, color }) => (
                  <div
                    key={name}
                    className="flex items-start gap-3 rounded-xl border border-[#ebebeb] p-3"
                  >
                    <div
                      className={`h-8 w-8 shrink-0 rounded-full ${color} flex items-center justify-center`}
                    >
                      <Icon size={15} className="text-white" />
                    </div>
                    <div className="flex flex-col items-start">
                      <span className="font-bold text-sm">{name}</span>
                      <p className="text-left mt-1 text-[#444748] text-xs md:text-sm">
                        {desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-left mt-5 text-[#444748] text-sm md:text-base">
                Features: Full TypeScript support with type declarations,
                Tailwind CSS styling for easy customization, ESM and CommonJS
                module support, published on npm.
              </p>
              <div className="flex items-center mt-3 gap-4">
                <a
                  href="https://stark-ui-projects.vercel.app/"
                  target="_blank"
                  className="flex flex-row items-center gap-1"
                >
                  <Link2 size={14} className="text-[#7C3AED]" />
                  <small className="text-[#7C3AED] font-bold">
                    Live Showcase
                  </small>
                </a>
                <a
                  href="https://www.npmjs.com/package/@omkarwarik1204/stark"
                  target="_blank"
                  className="flex flex-row items-center gap-1"
                >
                  <Code size={14} />
                  <small className="font-bold">npm</small>
                </a>
              </div>
            </div>
          </Reveal>

          <hr className="border-t border-[#ebebeb] my-8" />
          <Reveal className="flex flex-col items-start w-full">
            <h1 className="text-[24px] font-bold">Open Source Contributions</h1>
            <small className="text-[#444748]">
              Shipping fixes and features on other people's codebases
            </small>

            <div className="mt-5 w-full rounded-2xl border border-[#ebebeb] p-4 md:p-5">
              <div className="flex flex-row items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <GitBranch size={16} className="text-[#7C3AED]" />
                  <h1 className="font-bold">DevBoard</h1>
                  <span className="text-xs font-light text-[#444748]">
                    MERN Kanban App
                  </span>
                </div>
                <a
                  href="https://github.com/anoopcodehack/DevBoard"
                  target="_blank"
                  className="flex flex-row items-center gap-1"
                >
                  <Code size={14} />
                  <small className="font-bold">Repository</small>
                </a>
              </div>

              <div className="relative mt-6 flex flex-col gap-6">
                <div className="absolute left-3.75 top-2 bottom-2 w-px bg-[#ebebeb]" />

                {[
                  {
                    icon: ShieldCheck,
                    color: "bg-[#DC2626]",
                    title: "Hardened API error handling",
                    desc: "Added try/catch error handling across API routes, eliminating unhandled server crashes on invalid requests, following a Git branching and pull request-based code review workflow.",
                    pr: "PR #105",
                    href: "https://github.com/anoopcodehack/DevBoard/pull/105",
                  },
                  {
                    icon: Sparkles,
                    color: "bg-[#7C3AED]",
                    title: "AI-powered tag auto-suggestion",
                    desc: "Built a feature using the Gemini API and a custom React hook that analyzes task content to recommend relevant tags in real time.",
                    pr: "PR #127",
                    href: "https://github.com/anoopcodehack/DevBoard/pull/127",
                  },
                  {
                    icon: ListFilter,
                    color: "bg-blue-500",
                    title: "Priority filter for the Dashboard",
                    desc: "Added a priority filter dropdown to the Dashboard navbar so users can narrow the Kanban board to High, Medium, Low, or All priority tasks. Frontend-only change, no backend or API changes required.",
                    pr: "PR #341",
                    href: "https://github.com/anoopcodehack/DevBoard/pull/341",
                  },
                ].map(({ icon: Icon, color, title, desc, pr, href }) => (
                  <div key={title} className="relative flex items-start gap-4 pl-0">
                    <div
                      className={`relative z-10 h-8 w-8 shrink-0 rounded-full ${color} flex items-center justify-center`}
                    >
                      <Icon size={15} className="text-white" />
                    </div>
                    <div className="flex flex-col items-start">
                      <div className="flex items-center flex-wrap gap-2">
                        <h1 className="font-bold text-sm md:text-base">
                          {title}
                        </h1>
                        {pr && (
                          <a
                            href={href}
                            target="_blank"
                            className="px-2 py-0.5 rounded-full bg-[#f4f4f5] text-[#7C3AED] text-xs font-bold hover:bg-[#ebebeb]"
                          >
                            {pr}
                          </a>
                        )}
                      </div>
                      <p className="text-left mt-1 text-[#444748] text-sm md:text-base">
                        {desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <hr className="border-t border-[#ebebeb] my-8" />
          <Reveal className="flex flex-col items-center">
            <Suspense fallback={<div className="h-37.5 w-full" />}>
              <GitHubCalendar
                username="omkarwarik02"
                colorScheme="light"
                fontSize={12}
                year={new Date().getFullYear()}
              />
            </Suspense>
          </Reveal>
          <hr className="border-t border-[#ebebeb] my-8" />
          <div id="projects" className="flex flex-col items-start">
            <Reveal className="flex flex-col items-start">
              <h1 className="text-[24px] font-bold">My Projects</h1>
              <small className="text-[#444748]">Check out my latest work</small>
            </Reveal>

            <div className="flex flex-col gap-6 mt-5 w-full">
              {projects.map((project, i) => (
                <Reveal key={project.title} delay={i * 0.1} className="w-full">
                  <ProjectDialog project={project} />
                </Reveal>
              ))}
            </div>
          </div>
          <hr className="border-t border-[#ebebeb] my-16" />

          <Reveal id="contact" className="flex flex-col text-center">
            <h1 className="font-bold">Get in touch</h1>
            <small className="mt-3 px-4">
              I'm currently open to full-time entry-level roles. Feel free to
              reach out at omkarwarik1204@gmail.com, I'll respond whenever I
              can.
            </small>
          </Reveal>

          <Reveal delay={0.1} className="flex gap-4 items-center justify-center mt-3">
            <a
              href="mailto:omkarwarik1204@gmail.com"
              className="text-xs text-[#444748] hover:text-[#111111]"
            >
              Email
            </a>
            <a
              href="https://www.linkedin.com/in/omkar-warik-7360b122b/"
              target="_blank"
              className="text-xs text-[#444748] hover:text-[#111111]"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/omkarwarik02?tab=overview&from=2026-01-01&to=2026-01-12"
              target="_blank"
              className="text-xs text-[#444748] hover:text-[#111111]"
            >
              GitHub
            </a>
          </Reveal>
        </div>
      </div>
      <Reveal className="mt-20 border-t border-[#ebebeb] py-8 w-full text-center">
        <small className="text-[#444748]">
          © 2026 Omkar Warik. Built with precision.
        </small>
      </Reveal>
    </>
  );
}
export default Hero;
