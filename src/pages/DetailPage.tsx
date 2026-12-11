import { useParams } from "react-router-dom";
import type { DetailItem } from "../data";
import { BackLink } from "../components/BackLink";
import { PageHeader } from "../components/PageHeader";
import { DetailSectionBlock } from "../components/DetailSectionBlock";
import { ProjectMedia } from "../components/ProjectMedia";
import { Reveal } from "../components/Reveal";

export default function DetailPage({ items }: { items: DetailItem[] }) {
  const { slug } = useParams();
  const item = items.find((i) => i.slug === slug);


  if (!item) {
    return (
      <main className="mx-auto flex max-w-column flex-col gap-6 px-6 py-24">
        <BackLink />
        <p className="m-0">Page not found.</p>
      </main>
    );
  }

  return (
    // key: switching between two detail pages remounts, so the entrance animation replays.
    <main key={item.slug} className="mx-auto flex max-w-column flex-col gap-14 px-6 pt-24 pb-30">
      <div className="flex flex-col gap-4">
        <Reveal>
          <BackLink />
        </Reveal>
        <Reveal delay={0.04}>
          <PageHeader title={item.title} description={item.description} stats={item.stats} />
        </Reveal>
      </div>
      <Reveal delay={0.08}>
        <ProjectMedia key={item.slug} image={item.image} details={item.details} />
      </Reveal>

      {item.sections.map((section) => (
        <Reveal key={section.heading}>
          <DetailSectionBlock section={section} />
        </Reveal>
      ))}

      {item.links.length > 0 && (
        <Reveal>
        <section className="flex flex-col gap-3.5">
          <h2 className="m-0 text-body font-medium">Links</h2>
          <div className="flex flex-wrap gap-[22px]">
            {item.links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="py-1 underline decoration-underline underline-offset-4 transition-colors hover:decoration-ink"
              >
                {l.label} ↗
              </a>
            ))}
          </div>
        </section>
        </Reveal>
      )}
    </main>
  );
}