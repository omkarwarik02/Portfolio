import { elsewhere } from "../data";




export function Elsewhere(){
    return(
        <section className="flex flex-col gap-[18px]">
            <h2 className="m-o text-body font-medium">Elsewhere</h2>

            <div className="flex flex-wrap gap-x-[22px] gap-y-1.5 text-muted">
                {elsewhere.map((link)=>{
                    const isExternal = link.href.startsWith("http");
                    return(
                        <a
                        key={link.label}
                        href={link.href}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        className="py-1 underline decoration-underline underline-offset-4 transition-colors duration-200 hover:text-ink hover:decoration-ink"
                        >
                            {link.label}
                        </a>
                    )
                })}

            </div>
        </section>
    )
}