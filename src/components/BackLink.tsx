import { Link } from "react-router-dom";

export function BackLink() {
  return (
    <Link to="/" className="self-start py-2 text-muted transition-colors duration-150 hover:text-ink">
      ← Back
    </Link>
  );
}