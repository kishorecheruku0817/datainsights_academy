import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles, CalendarDays, Clock, IndianRupee } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-52 right-10 h-[520px] w-[520px] rounded-full bg-emerald-500/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl px-4 py-16 relative">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-slate-200"
        >
          <Sparkles className="h-4 w-4 text-emerald-300" />
          DataInsights Academy • Live Weekdays • 4 Weeks
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="mt-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl"
        >
          Python Foundations for{" "}
          <span className="bg-gradient-to-r from-slate-100 to-slate-300 bg-clip-text text-transparent">
            Data & ML
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="mt-4 max-w-2xl text-base text-slate-300 sm:text-lg"
        >
          Build strong Python, NumPy, Pandas, and Data Visualization foundations
          — so you can confidently step into Machine Learning.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.15 }}
          className="mt-8 flex flex-col gap-3 sm:flex-row"
        >
          <Link
            to="/register"
            className="rounded-2xl bg-white px-6 py-3 text-center text-sm font-semibold text-slate-900 hover:bg-slate-200"
          >
            Register for Upcoming Batch
          </Link>
          <a
            href="#curriculum"
            className="rounded-2xl border border-white/10 bg-white/5 px-6 py-3 text-center text-sm font-semibold text-white hover:bg-white/10"
          >
            View Curriculum
          </a>
        </motion.div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          <Stat
            icon={<CalendarDays className="h-4 w-4" />}
            title="Duration"
            value="4 Weeks"
          />
          <Stat
            icon={<Clock className="h-4 w-4" />}
            title="Timing"
            value="IST 9:00–10:30 PM / EST 10:30 AM–12:00 PM"
          />
          <Stat
            icon={<IndianRupee className="h-4 w-4" />}
            title="Fee"
            value="₹8,000 (incl. recordings)"
          />
        </div>
      </div>
    </section>
  );
}

function Stat({ icon, title, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="flex items-center gap-2 text-xs text-slate-400">
        <span className="text-slate-300">{icon}</span>
        {title}
      </div>
      <div className="mt-2 text-sm font-semibold text-slate-100">{value}</div>
    </div>
  );
}
