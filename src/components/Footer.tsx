import { profile } from "../data";

export function Footer() {
  return (
    <footer className="mx-auto w-full max-w-column px-6 pb-12 text-center text-small text-muted">
      Built by {profile.name}
    </footer>
  );
}
