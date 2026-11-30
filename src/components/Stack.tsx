import { LogoTooltip } from "@omkarwarik1204/stark";
import { stack } from "../data";


export function Stack(){
    return(
        <section className="flex flex-col gap-[18px]">
            <h2 className="m-0 text-body font-medium">Stack</h2>

            <div className="flex flex-wrap gap-4">
                {stack.map(({name,icon:Icon}) =>(
                    <LogoTooltip 
                    key={name}
            label={name}
            size={28}
            logo={<Icon size={28} aria-label={name} />}
                    
                    
                    />
                ))}
            </div>
        </section>
    )
}