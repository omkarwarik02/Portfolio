import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { profile } from "../data";

/**
 * Sits in the page's top-left corner. From md up it stays pinned beside the text column, passing over
 * the edge of wide screenshots; on phones it scrolls away so it never covers the text.
 * Keep it outside <Reveal>: a transformed parent would break the fixed positioning.
 */
export function BackLink() {
  return (
    <Link
      to="/"
      aria-label="Back to home"
      className="group absolute top-6 left-6 z-10 flex h-11 items-center gap-2 rounded-full bg-surface pr-4 pl-3 text-meta font-medium text-ink transition-colors duration-200 hover:bg-hairline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink active:bg-underline md:fixed"
    >
      <ArrowLeft
        size={18}
        aria-hidden="true"
        className="transition-transform duration-200 group-hover:-translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
      />
      <img src={profile.photo} alt="" width={26} height={26} className="size-6.5 rounded-full bg-avatar object-cover" />
      Home
    </Link>
  );
}
