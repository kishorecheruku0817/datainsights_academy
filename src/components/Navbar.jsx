import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        {/* Left: Logo + Title */}
        <Link to="/" className="flex items-center gap-3">
          <img
            src={logo}
            alt="DataInsights Academy"
            className="h-9 w-auto object-contain"
          />
          <span className="text-lg font-semibold tracking-wide">
            DataInsights <span className="text-slate-400">Academy</span>
          </span>
        </Link>

        {/* Right: Navigation */}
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
