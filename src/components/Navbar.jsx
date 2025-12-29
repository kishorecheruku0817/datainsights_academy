import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-xl bg-white/10 ring-1 ring-white/10" />
          <div className="leading-tight">
            <div className="text-sm font-semibold tracking-wide">
              DataInsights
            </div>
            <div className="text-xs text-slate-300">Academy</div>
          </div>
        </Link>

        <nav className="flex items-center gap-3">
          <a
            href="#curriculum"
            className="text-sm text-slate-300 hover:text-white"
          >
            Curriculum
          </a>
          <a
            href="#schedule"
            className="text-sm text-slate-300 hover:text-white"
          >
            Schedule
          </a>
          <a
            href="#pricing"
            className="text-sm text-slate-300 hover:text-white"
          >
            Pricing
          </a>
          <Link
            to="/register"
            className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-200"
          >
            Register
          </Link>
        </nav>
      </div>
    </header>
  );
}
