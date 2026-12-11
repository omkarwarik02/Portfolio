import { profile } from "../data";

export function About(){
    return(
        <section className="mt-2 flex flex-col gap-3.5">
            <p className="m-0 text-about text-muted">
                {profile.about.map((part,i)=>
                part.strong ? (
                    <span key={i} className="text-ink">{part.text}</span>
                ):(
                    <span key={i}>{part.text}</span>

                )
                )}
            </p>
            <div className="grid grid-cols-[88px_1fr] gap-3">
                <span className="text-muted">Based in</span>
                <span>{profile.basedIn}</span>
            </div>
        </section>
    )
}