import type { ReactNode } from "react";

type ExperimentCardProps = {
  caption: string;
  children: ReactNode;
};

export function ExperimentCard({ caption, children }: ExperimentCardProps) {
  return (
    <div className="flex aspect-square flex-col items-center justify-center gap-5 rounded-card bg-surface p-6 transition-transform duration-300 hover:-translate-y-1">
    
      <div className="relative flex w-full flex-1 items-center justify-center transform-[translateZ(0)]">
        {children}
      </div>
      <span className="text-small text-muted">{caption}</span>
    </div>
  );
}