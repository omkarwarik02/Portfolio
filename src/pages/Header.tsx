import { profile } from "../data";


export function Header(){
return(
    <header className="flex  gap-3.5 flex-col">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-avatar text-small font-semibold text-muted">
            {profile.initials}
        </span>
        <div className="flex flex-col">
            
            <h1 className="m-0 text-body font-medium">{profile.name}</h1>
            <span className="text-muted">{profile.role}</span>
        </div>
    </header>
    
)
}