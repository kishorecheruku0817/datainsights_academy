export default function Sections() {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-16">
      <section id="curriculum" className="mt-8">
        <h2 className="text-2xl font-bold">What you’ll learn</h2>
        <p className="mt-2 max-w-2xl text-slate-300">
          A structured, hands-on journey focused on real datasets and ML-ready
          foundations.
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <Card
            title="Week 1 — Python for Data"
            items={[
              "Python essentials (data-focused)",
              "Functions, collections, file handling (CSV/JSON)",
              "Jupyter workflow + best practices",
            ]}
          />
          <Card
            title="Week 2 — NumPy Foundations"
            items={[
              "Arrays, slicing, shapes, dtypes",
              "Vectorization & broadcasting",
              "Numerical operations used in ML",
            ]}
          />
          <Card
            title="Week 3 — Pandas for Real Data"
            items={[
              "Cleaning messy data (missing values, duplicates)",
              "GroupBy, merge/join, filtering",
              "Datetime operations + best patterns",
            ]}
          />
          <Card
            title="Week 4 — Visualization + Mini Project"
            items={[
              "Matplotlib fundamentals",
              "Seaborn EDA plots (box, heatmap, pairplot, etc.)",
              "End-to-end mini project using real data",
            ]}
          />
        </div>
      </section>

      <section id="schedule" className="mt-14">
        <h2 className="text-2xl font-bold">Schedule</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <Info title="Mode" value="Live online + recordings" />
          <Info title="Batch" value="Weekdays (IST + EST friendly)" />
          <Info
            title="Timing"
            value="IST 9:00–10:30 PM / EST 10:30 AM–12:00 PM"
          />
        </div>
      </section>

      <section id="pricing" className="mt-14">
        <h2 className="text-2xl font-bold">Pricing</h2>
        <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="text-sm text-slate-300">Course Fee</div>
              <div className="mt-1 text-3xl font-bold">₹8,000</div>
              <div className="mt-2 text-sm text-slate-300">
                Includes live classes, recordings, materials, assignments, and
                mini project guidance.
              </div>
            </div>
            <a
              href="/register"
              className="rounded-2xl bg-white px-6 py-3 text-center text-sm font-semibold text-slate-900 hover:bg-slate-200"
            >
              Register Now
            </a>
          </div>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-bold">What you will achieve</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <Card
            title="You’ll be able to"
            items={[
              "Clean real-world datasets confidently using Pandas",
              "Perform fast numerical analysis using NumPy",
              "Create meaningful EDA charts with Matplotlib & Seaborn",
              "Build a GitHub-ready mini data project",
            ]}
          />
          <Card
            title="You’ll feel confident in"
            items={[
              "Data cleaning & preprocessing mindset",
              "Explaining insights from charts",
              "ML readiness foundations before starting ML algorithms",
              "A structured learning path (no confusion)",
            ]}
          />
        </div>
      </section>
    </div>
  );
}

function Card({ title, items }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
      <div className="text-lg font-semibold">{title}</div>
      <ul className="mt-4 space-y-2 text-sm text-slate-300">
        {items.map((x) => (
          <li key={x} className="flex gap-2">
            <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-slate-400" />
            <span>{x}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Info({ title, value }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
      <div className="text-xs text-slate-400">{title}</div>
      <div className="mt-2 text-sm font-semibold">{value}</div>
    </div>
  );
}
