import {
  DynamicIslandNavbar,
  LikeButton,
  FileDownloadButton,
  LogoTooltip,
  DropdownMenu,
  FAQAccordion,
} from "@omkarwarik1204/stark";
import { ExperimentCard } from "./ExperimentCard";

import { SiReact } from "react-icons/si";

export function Experiments() {
 

  return (
    <section className="mx-auto flex w-full max-w-grid flex-col gap-[22px] px-6 pb-32">
      <h2 className="mx-auto m-0 w-full max-w-[412px] text-body font-medium">
        Experiments
      </h2>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-4">
        <ExperimentCard caption="DynamicIslandNavbar - stark ">
          <DynamicIslandNavbar
            brand="Omkar"
            links={[
              { label: "Work", href: "#" },
              { label: "Contact", href: "#" },
            ]}
          />
        </ExperimentCard>
        <ExperimentCard caption="LikeButton · click me">
          <LikeButton  initialCount={0} initialIsLiked={false}  />
        </ExperimentCard>

        <ExperimentCard caption="FileDownloadButton · get my resume">
          <FileDownloadButton
            href="https://drive.google.com/file/d/1oelSIcbp1veehb-FGMxheH26FmZ77y9L/view?usp=sharing"
            download="Omkar_Warik_Resume.pdf"
          />
        </ExperimentCard>

        <ExperimentCard caption="LogoTooltip · hover the logo">
          <LogoTooltip label="React" size={40} logo={<SiReact size={40} />} />
        </ExperimentCard>

        <ExperimentCard caption="DropdownMenu · pick one">
          <DropdownMenu
            label="Choose a project"
            options={[
              { value: "voicedesk", label: "VoiceDesk" },
              { value: "quicklist", label: "QuickList" },
              { value: "devlens", label: "DevLens" },
            ]}
          />
        </ExperimentCard>

        <ExperimentCard caption="FAQAccordion · open a question">
          <FAQAccordion
            className="w-full"
            items={[
              { question: "What is stark?", answer: "My minimalist React component library." },
              { question: "What's it built with?", answer: "React 19 and Tailwind CSS." },
              { question: "Can I use it?", answer: "Yes, install @omkarwarik1204/stark from npm." },
            ]}
          />
        </ExperimentCard>
      </div>
    </section>
  );
}
