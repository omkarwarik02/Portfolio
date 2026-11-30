
import { useState } from "react";
import type { DetailItem } from "../data";

type ProjectMediaProps = Pick<DetailItem, "image" | "details">;

export function ProjectMedia({ image, details }: ProjectMediaProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = image && !imageFailed;

  if (!showImage && !details?.length) return null;

  return (
    <section className="flex flex-col gap-6">
      {showImage && (
        <img
          src={image.src}
          alt={image.alt}
          loading="lazy"
          onError={() => setImageFailed(true)}
          // Breaks out of the narrow page column to the Experiments grid width (980px),
          // shrinking to the viewport minus page padding on smaller screens.
          className="relative left-1/2 aspect-video w-[min(calc(var(--container-grid)-3rem),calc(100vw-3rem))] max-w-none -translate-x-1/2 rounded-card bg-surface object-contain"
        />
      )}

      {details?.map((paragraph, i) => (
        <p key={i} className="m-0 leading-relaxed">
          {paragraph}
        </p>
      ))}
    </section>
  );
}
