import type { Stat } from "../data";


type PageHeaderProps = {title:string; description:string; stats:Stat[]};

export function PageHeader({ title, description,stats}:PageHeaderProps){
    return(
        <header className="flex flex-col gap-1.5">
            <h1 className="m-0 text-title font-medium tracking-[-0.01em]">{title}</h1>
            <p className="m-0 text-muted">{description}</p>
            <div className="flex flex-wrap gap-x-[18px] gap-y-1 pt-2.5 text-meta text-muted">
                {stats.map((s) =>(
                    <span key={`${s.value}-${s.label ?? ""}`}>
                        {s.value}
                        {s.label && ` ${s.label}`}
                    </span>
                ))}
            </div>
        </header>
    )
}