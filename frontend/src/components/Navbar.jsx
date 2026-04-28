import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="fixed top-0 z-50 w-full border-b border-blue-300/20 bg-slate-950/50 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2 font-display text-2xl font-bold">
          <svg width="20" height="20" viewBox="0 0 24 24" className="text-blue-400">
            <circle cx="5" cy="12" r="2" fill="currentColor" />
            <circle cx="12" cy="5" r="2" fill="currentColor" />
            <circle cx="19" cy="12" r="2" fill="currentColor" />
            <circle cx="12" cy="19" r="2" fill="currentColor" />
            <path d="M7 12h10M12 7v10" stroke="currentColor" strokeWidth="1.3" />
          </svg>
          <span>NeuroSum</span>
        </Link>
        <div className="flex gap-6 text-sm text-slate-300">
          <a href="/#tool" className="hover:text-blue-300">
            Summarizer
          </a>
          <Link to="/research" className="hover:text-blue-300">
            Research
          </Link>
        </div>
      </div>
    </nav>
  );
}
