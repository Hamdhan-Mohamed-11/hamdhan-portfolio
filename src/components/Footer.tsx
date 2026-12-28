import { profile } from "../data/profile";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-col gap-3 py-8 text-sm text-slate sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p>
          Built with React, Tailwind CSS and Motion. <a href="#top" className="link">Back to top</a>
        </p>
      </div>
    </footer>
  );
}
