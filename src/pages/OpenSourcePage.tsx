import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";

export default function OpenSourcePage(){
    const {slug} = useParams();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [slug]);

    return(
        <main className="mx-auto max-w-column px-6 py-24">
            <Link to="/" className="text-muted">← Back</Link>
            <h1 className="text-title font-medium">{slug}</h1>
        </main>
    )
}