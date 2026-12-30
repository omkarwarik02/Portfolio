import { profile } from "../data";
import { About } from "./About";


export function Header(){
return(
    <header className="flex  gap-3.5 flex-col">
        {/* avatar.jpeg is a square crop of the portrait (top of hair to chin), so it needs no zooming. */}
        <img
            src={profile.photo}
            alt={profile.name}
            width={64}
            height={64}
            className="size-16 shrink-0 rounded-full bg-avatar object-cover"
        />
        <div className="flex flex-col">
            
            <h1 className="m-0 text-body font-medium">{profile.name}</h1>
            <span className="text-muted">{profile.role}</span>
            <About />
        </div>
    </header>
    
)
}