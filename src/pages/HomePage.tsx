
import { Header } from "./Header";
import { About } from "./About";
import { education, openSource, projects } from "../data";
import { NoteList } from "../components/NoteList";
import { Elsewhere } from "../components/Elsewhere";
import { Experiments } from "../components/Experiments";
import { Contact } from "../components/Contact";
import { GitHubGrid } from "../components/GitHubGrid";
import { Stack } from "../components/Stack";
import { Reveal } from "../components/Reveal";



export default function HomePage(){

    const projectItems = projects.map((p) =>({
        title:p.title,
        note:p.note,
        to:`/projects/${p.slug}`,
    }))

    const openSourceItems = openSource.map((o) =>({
        title:o.title,
        note:o.note,
        to:`/open-source/${o.slug}`,
    }));

    return(
        <>
        <main className="mx-auto flex flex-col max-w-column gap-24 px-6 pt-30 pb-32">
          
          <Reveal><Header /></Reveal>
          <Reveal delay={0.04}><About /></Reveal>
          <Reveal delay={0.08}><NoteList heading="Projects" items={projectItems} /></Reveal>
          <Reveal delay={0.12}><NoteList heading="Open Source" items={openSourceItems}/></Reveal>
          <Reveal><NoteList  heading="Education" items={education}/></Reveal>
          <Reveal><Elsewhere /></Reveal>
          <Reveal><GitHubGrid /></Reveal>
          <Reveal><Stack /></Reveal>
        </main>
          <Reveal><Experiments /></Reveal>
          <Reveal><Contact /></Reveal>
          </>
    )
}