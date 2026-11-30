
import type { DetailSection } from "../data";

export function DetailSectionBlock({ section}:{section:DetailSection}){
    return(
        <section className="flex flex-col gap-3.5">
            <h2 className="m-0 text-body font-medium">{section.heading}</h2>

            {section.body && <p className="m-0 text-muted">{section.body}</p>}

            {section.entries &&(
                <div className="flex flex-col gap-[18px]">
                    {section.entries.map((e) =>{
                        const inner = (
                            <>
                <span className="flex items-baseline justify-between gap-3">
                  <span>{e.title}</span>
                  {e.tag && <span className="shrink-0 text-small text-muted">{e.tag}{e.href ? " ↗" : ""}</span>}
                </span>
                <span className="text-muted">{e.text}</span>
              </>
                        );

                        return e.href ? (

                            <a key={e.title} href={e.href} target="_blank" rel="noopener noreferrer" className="flex flex-col hover:[&>span:first-child>span:first-child]:underline">{inner}</a>
                        ):(
                               <div key={e.title} className="flex flex-col">{inner}</div>
                        )
                    })}
                </div>
            )}
        </section>
    )
}
